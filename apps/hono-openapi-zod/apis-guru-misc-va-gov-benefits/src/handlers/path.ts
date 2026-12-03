import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({
                  Message: z
                    .string()
                    .meta({ description: 'Error detail', examples: ['Unauthorized Request'] })
                    .exactOptional(),
                })
                .refine((val) => ['data'].every((key) => key in val)),
            ),
          },
        },
        description: 'Unauthorized request',
      },
      '403': {
        content: { 'application/xml': { schema: resolver(DocumentUploadFailureSchema) } },
        description: 'Document upload failed',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(z.object({ errors: z.array(ErrorModelSchema) })) },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .looseObject({
                  Message: z
                    .string()
                    .meta({ description: 'message', examples: ['API rate limit exceeded'] })
                    .exactOptional(),
                })
                .refine((val) => ['data'].every((key) => key in val)),
            ),
          },
        },
        description: 'Too many requests',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .looseObject({
                  code: z
                    .string()
                    .meta({
                      description:
                        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                      examples: [500],
                    })
                    .exactOptional(),
                  detail: z
                    .string()
                    .meta({
                      description: 'Human readable error detail. Only present if status = "error"',
                      examples: ['Internal server error'],
                    })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({
                      description:
                        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                      examples: [500],
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({
                      description: 'Human readable title description.',
                      examples: ['Internal server error'],
                    })
                    .exactOptional(),
                })
                .refine((val) => ['data'].every((key) => key in val)),
            ),
          },
        },
        description: 'Internal server error',
      },
    },
    summary: 'Accepts document upload.',
    tags: ['VBA Documents'],
  }),
  validator('header', z.object({ 'content-md5': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
