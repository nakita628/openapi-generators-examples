import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DocumentUploadFailureSchema, ErrorModelSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    Message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Error detail',
                        jsonSchemaExamples: ['Unauthorized Request'],
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(Schema.makeFilter((input) => ['data'].every((key) => key in input))),
              ),
            ),
          },
        },
        description: 'Unauthorized request',
      },
      '403': {
        content: {
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentUploadFailureSchema)),
          },
        },
        description: 'Document upload failed',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ errors: Schema.Array(ErrorModelSchema) })),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    Message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'message',
                        jsonSchemaExamples: ['API rate limit exceeded'],
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(Schema.makeFilter((input) => ['data'].every((key) => key in input))),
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Human readable error detail. Only present if status = "error"',
                        jsonSchemaExamples: ['Internal server error'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Human readable title description.',
                        jsonSchemaExamples: ['Internal server error'],
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(Schema.makeFilter((input) => ['data'].every((key) => key in input))),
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
    Schema.toStandardSchemaV1(Schema.Struct({ 'content-md5': Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
