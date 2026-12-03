import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DocumentUploadFailureSchema, ErrorModelSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const pathHandler = new Hono().put(
  '/path',
  describeRoute({
    description:
      'Accepts document metadata, document binary, and attachment binaries. Full URL, including\nquery parameters, provided from POST `/document_uploads`.\n\n## Example Payload\n\nThe following demonstrates a (redacted) multipart payload suitable for submitting to the PUT\nendpoint. Most programming languages should have provisions for assembling a multipart\npayload like this without having to do so manually.\n\n```\n--17de1ed8f01442b2a2d7a93506314b76\nContent-Disposition: form-data; name="metadata"\nContent-Type: application/json\n\n{"veteranFirstName": "Jane",\n"veteranLastName": "Doe",\n"fileNumber": "012345678",\n"zipCode": "97202",\n"source": "MyVSO",\n"docType": "21-22"\n"businessLine": "CMP"}\n--17de1ed8f01442b2a2d7a93506314b76\nContent-Disposition: form-data; name="content"\nContent-Type: application/pdf\n\n<Binary PDF contents>\n--17de1ed8f01442b2a2d7a93506314b76\nContent-Disposition: form-data; name="attachment1"\nContent-Type: application/pdf\n\n<Binary PDF attachment contents>\n--17de1ed8f01442b2a2d7a93506314b76--\n```\n\nThis PUT request would have an overall HTTP Content-Type header:\n\n```\nContent-Type: multipart/form-data; boundary=17de1ed8f01442b2a2d7a93506314b76\n```\n\nNote that the Content-Disposition parameter "name" in each part must be the expected values\n"metadata", "content", "attachment1"..."attachmentN". The attachment attributes must be named \nexactly as they are listed here (case sensitive), for example: "attachment_1" or "Attachment2"\nare invalid.\n\nThis is an example curl command:\n\n```\ncurl -v -L -X PUT \'<Location from \\uploads>\' -F \'metadata="{\\"veteranFirstName\\": \\"Jane\\",\\"veteranLastName\\": \\"Doe\\",\\"fileNumber\\": \\"012345678\\",\\"zipCode\\": \\"97202\\",\\"source\\": \\"MyVSO\\",\\"docType\\": \\"21-22\\",\\"businessLine\\": \\"CMP\\"}";type=application/json\' -F \'content=@"content.pdf"\' -F \'attachment1=@"file1.pdf"\' -F \'attachment2=@"another_file.pdf"\'\n```\n',
    operationId: 'putBenefitsDocumentUpload',
    responses: {
      '200': { description: 'Document upload staged' },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Message: Type.Optional(
                    Type.String({
                      description: 'Error detail',
                      examples: ['Unauthorized Request'],
                    }),
                  ),
                  data: Type.Unknown(),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized request',
      },
      '403': {
        content: {
          'application/xml': { schema: resolver(toStandardSchemaV1(DocumentUploadFailureSchema)) },
        },
        description: 'Document upload failed',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ errors: Type.Array(ErrorModelSchema) })),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Message: Type.Optional(
                    Type.String({ description: 'message', examples: ['API rate limit exceeded'] }),
                  ),
                  data: Type.Unknown(),
                }),
              ),
            ),
          },
        },
        description: 'Too many requests',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  code: Type.Optional(
                    Type.String({
                      description:
                        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                      examples: [500],
                    }),
                  ),
                  detail: Type.Optional(
                    Type.String({
                      description: 'Human readable error detail. Only present if status = "error"',
                      examples: ['Internal server error'],
                    }),
                  ),
                  status: Type.Optional(
                    Type.String({
                      description:
                        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                      examples: [500],
                    }),
                  ),
                  title: Type.Optional(
                    Type.String({
                      description: 'Human readable title description.',
                      examples: ['Internal server error'],
                    }),
                  ),
                  data: Type.Unknown(),
                }),
              ),
            ),
          },
        },
        description: 'Internal server error',
      },
    },
    summary: 'Accepts document upload.',
    tags: ['VBA Documents'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'content-md5': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
