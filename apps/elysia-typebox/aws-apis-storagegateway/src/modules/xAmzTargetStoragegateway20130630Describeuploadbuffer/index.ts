import { Elysia } from 'elysia'
import {
  DescribeUploadBufferInputSchema,
  DescribeUploadBufferOutputSchema,
  DiskIdSchema,
  DiskIdsSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribeuploadbufferModel } from './model'

export const xAmzTargetStoragegateway20130630Describeuploadbuffer = new Elysia()
  .model({
    DescribeUploadBufferInput: DescribeUploadBufferInputSchema,
    DescribeUploadBufferOutput: DescribeUploadBufferOutputSchema,
    DiskId: DiskIdSchema,
    DiskIds: DiskIdsSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Long: LongSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DescribeuploadbufferModel.DescribeUploadBufferHeaders,
    body: 'DescribeUploadBufferInput',
    response: {
      200: 'DescribeUploadBufferOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the upload buffer of a gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>The response includes disk IDs that are configured as upload buffer space, and it includes the amount of upload buffer space allocated and used.</p>',
      operationId: 'DescribeUploadBuffer',
    },
  })
