import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { PathModel } from './model'

export const path = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .put('/path', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PathModel.putBenefitsDocumentUploadHeaders,
    response: {
      200: t.Void(),
      401: PathModel.putBenefitsDocumentUploadResponse401,
      403: t.Void(),
      422: PathModel.putBenefitsDocumentUploadResponse422,
      429: PathModel.putBenefitsDocumentUploadResponse429,
      500: PathModel.putBenefitsDocumentUploadResponse500,
    },
    detail: {
      tags: ['VBA Documents'],
      summary: 'Accepts document upload.',
      description:
        'Accepts document metadata, document binary, and attachment binaries. Full URL, including\nquery parameters, provided from POST `/document_uploads`.\n\n## Example Payload\n\nThe following demonstrates a (redacted) multipart payload suitable for submitting to the PUT\nendpoint. Most programming languages should have provisions for assembling a multipart\npayload like this without having to do so manually.\n\n```\n--17de1ed8f01442b2a2d7a93506314b76\nContent-Disposition: form-data; name="metadata"\nContent-Type: application/json\n\n{"veteranFirstName": "Jane",\n"veteranLastName": "Doe",\n"fileNumber": "012345678",\n"zipCode": "97202",\n"source": "MyVSO",\n"docType": "21-22"\n"businessLine": "CMP"}\n--17de1ed8f01442b2a2d7a93506314b76\nContent-Disposition: form-data; name="content"\nContent-Type: application/pdf\n\n<Binary PDF contents>\n--17de1ed8f01442b2a2d7a93506314b76\nContent-Disposition: form-data; name="attachment1"\nContent-Type: application/pdf\n\n<Binary PDF attachment contents>\n--17de1ed8f01442b2a2d7a93506314b76--\n```\n\nThis PUT request would have an overall HTTP Content-Type header:\n\n```\nContent-Type: multipart/form-data; boundary=17de1ed8f01442b2a2d7a93506314b76\n```\n\nNote that the Content-Disposition parameter "name" in each part must be the expected values\n"metadata", "content", "attachment1"..."attachmentN". The attachment attributes must be named \nexactly as they are listed here (case sensitive), for example: "attachment_1" or "Attachment2"\nare invalid.\n\nThis is an example curl command:\n\n```\ncurl -v -L -X PUT \'<Location from \\uploads>\' -F \'metadata="{\\"veteranFirstName\\": \\"Jane\\",\\"veteranLastName\\": \\"Doe\\",\\"fileNumber\\": \\"012345678\\",\\"zipCode\\": \\"97202\\",\\"source\\": \\"MyVSO\\",\\"docType\\": \\"21-22\\",\\"businessLine\\": \\"CMP\\"}";type=application/json\' -F \'content=@"content.pdf"\' -F \'attachment1=@"file1.pdf"\' -F \'attachment2=@"another_file.pdf"\'\n```\n',
      operationId: 'putBenefitsDocumentUpload',
    },
  })
