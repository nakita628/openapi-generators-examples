import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  GetFileUploadURLRequestSchema,
  GetFileUploadURLResponseSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117GetfileuploadurlModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Getfileuploadurl = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    GetFileUploadURLRequest: GetFileUploadURLRequestSchema,
    GetFileUploadURLResponse: GetFileUploadURLResponseSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117GetfileuploadurlModel.GetFileUploadURLHeaders,
      body: 'GetFileUploadURLRequest',
      response: { 200: 'GetFileUploadURLResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>GetFileUploadURL</code> operation generates and returns a temporary URL. You use the temporary URL to retrieve a file uploaded by a Worker as an answer to a FileUploadAnswer question for a HIT. The temporary URL is generated the instant the GetFileUploadURL operation is called, and is valid for 60 seconds. You can get a temporary file upload URL any time until the HIT is disposed. After the HIT is disposed, any uploaded files are deleted, and cannot be retrieved. Pending Deprecation on December 12, 2017. The Answer Specification structure will no longer support the <code>FileUploadAnswer</code> element to be used for the QuestionForm data structure. Instead, we recommend that Requesters who want to create HITs asking Workers to upload files to use Amazon S3. ',
        operationId: 'GetFileUploadURL',
      },
    },
  )
