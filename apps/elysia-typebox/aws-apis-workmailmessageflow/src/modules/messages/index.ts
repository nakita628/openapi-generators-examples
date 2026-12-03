import { Elysia } from 'elysia'
import {
  GetRawMessageContentResponseSchema,
  InvalidContentLocationSchema,
  MessageFrozenSchema,
  MessageRejectedSchema,
  PutRawMessageContentResponseSchema,
  ResourceNotFoundExceptionSchema,
  S3ReferenceSchema,
  MessageContentBlobSchema,
  S3BucketIdTypeSchema,
  S3KeyIdTypeSchema,
  S3VersionTypeSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    GetRawMessageContentResponse: GetRawMessageContentResponseSchema,
    InvalidContentLocation: InvalidContentLocationSchema,
    MessageFrozen: MessageFrozenSchema,
    MessageRejected: MessageRejectedSchema,
    PutRawMessageContentResponse: PutRawMessageContentResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Reference: S3ReferenceSchema,
    MessageContentBlob: MessageContentBlobSchema,
    S3BucketIdType: S3BucketIdTypeSchema,
    S3KeyIdType: S3KeyIdTypeSchema,
    S3VersionType: S3VersionTypeSchema,
  })
  .get('/messages/:messageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GetRawMessageContentParams,
    headers: MessagesModel.GetRawMessageContentHeaders,
    response: { 200: 'GetRawMessageContentResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Retrieves the raw content of an in-transit email message, in MIME format.',
      operationId: 'GetRawMessageContent',
    },
  })
  .post('/messages/:messageId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.PutRawMessageContentParams,
    headers: MessagesModel.PutRawMessageContentHeaders,
    body: MessagesModel.PutRawMessageContentBody,
    response: {
      200: 'PutRawMessageContentResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidContentLocation',
      482: 'MessageRejected',
      483: 'MessageFrozen',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the raw content of an in-transit email message, in MIME format.</p> <p>This example describes how to update in-transit email message. For more information and examples for using this API, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> <note> <p>Updates to an in-transit message only appear when you call <code>PutRawMessageContent</code> from an AWS Lambda function configured with a synchronous <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/lambda.html#synchronous-rules"> Run Lambda</a> rule. If you call <code>PutRawMessageContent</code> on a delivered or sent message, the message remains unchanged, even though <a href="https://docs.aws.amazon.com/workmail/latest/APIReference/API_messageflow_GetRawMessageContent.html">GetRawMessageContent</a> returns an updated message. </p> </note>',
      operationId: 'PutRawMessageContent',
    },
  })
