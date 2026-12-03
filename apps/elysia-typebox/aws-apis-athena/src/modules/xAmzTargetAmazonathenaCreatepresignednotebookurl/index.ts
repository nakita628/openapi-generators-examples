import { Elysia } from 'elysia'
import {
  AuthTokenSchema,
  CreatePresignedNotebookUrlRequestSchema,
  CreatePresignedNotebookUrlResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LongSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCreatepresignednotebookurlModel } from './model'

export const xAmzTargetAmazonathenaCreatepresignednotebookurl = new Elysia()
  .model({
    AuthToken: AuthTokenSchema,
    CreatePresignedNotebookUrlRequest: CreatePresignedNotebookUrlRequestSchema,
    CreatePresignedNotebookUrlResponse: CreatePresignedNotebookUrlResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Long: LongSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonathenaCreatepresignednotebookurlModel.CreatePresignedNotebookUrlHeaders,
    body: 'CreatePresignedNotebookUrlRequest',
    response: {
      200: 'CreatePresignedNotebookUrlResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, <code>CreatePresignedNotebookUrl</code> must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see <a href="https://docs.aws.amazon.com/athena/latest/ug/setting-up.html#setting-up-grant-programmatic-access">Grant programmatic access</a>.',
      operationId: 'CreatePresignedNotebookUrl',
    },
  })
