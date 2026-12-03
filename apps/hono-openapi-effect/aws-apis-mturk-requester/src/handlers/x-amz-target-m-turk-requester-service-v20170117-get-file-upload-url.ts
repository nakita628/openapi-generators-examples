import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  GetFileUploadURLResponseSchema,
  GetFileUploadURLRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117GetFileUploadUrlHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
  describeRoute({
    operationId: 'GetFileUploadURL',
    description:
      ' The <code>GetFileUploadURL</code> operation generates and returns a temporary URL. You use the temporary URL to retrieve a file uploaded by a Worker as an answer to a FileUploadAnswer question for a HIT. The temporary URL is generated the instant the GetFileUploadURL operation is called, and is valid for 60 seconds. You can get a temporary file upload URL any time until the HIT is disposed. After the HIT is disposed, any uploaded files are deleted, and cannot be retrieved. Pending Deprecation on December 12, 2017. The Answer Specification structure will no longer support the <code>FileUploadAnswer</code> element to be used for the QuestionForm data structure. Instead, we recommend that Requesters who want to create HITs asking Workers to upload files to use Amazon S3. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetFileUploadURLResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceFault',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceFaultSchema)) },
        },
      },
      '481': {
        description: 'RequestError',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RequestErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.GetFileUploadURL'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetFileUploadURLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
