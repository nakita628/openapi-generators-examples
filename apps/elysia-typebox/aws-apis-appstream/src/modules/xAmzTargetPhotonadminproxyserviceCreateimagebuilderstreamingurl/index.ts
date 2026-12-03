import { Elysia } from 'elysia'
import {
  CreateImageBuilderStreamingURLRequestSchema,
  CreateImageBuilderStreamingURLResultSchema,
  LongSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreateimagebuilderstreamingurlModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreateimagebuilderstreamingurl = new Elysia()
  .model({
    CreateImageBuilderStreamingURLRequest: CreateImageBuilderStreamingURLRequestSchema,
    CreateImageBuilderStreamingURLResult: CreateImageBuilderStreamingURLResultSchema,
    Long: LongSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceCreateimagebuilderstreamingurlModel.CreateImageBuilderStreamingURLHeaders,
      body: 'CreateImageBuilderStreamingURLRequest',
      response: {
        200: 'CreateImageBuilderStreamingURLResult',
        480: 'OperationNotPermittedException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Creates a URL to start an image builder streaming session.',
        operationId: 'CreateImageBuilderStreamingURL',
      },
    },
  )
