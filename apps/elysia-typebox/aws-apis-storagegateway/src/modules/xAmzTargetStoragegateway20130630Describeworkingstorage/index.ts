import { Elysia } from 'elysia'
import {
  DescribeWorkingStorageInputSchema,
  DescribeWorkingStorageOutputSchema,
  DiskIdSchema,
  DiskIdsSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribeworkingstorageModel } from './model'

export const xAmzTargetStoragegateway20130630Describeworkingstorage = new Elysia()
  .model({
    DescribeWorkingStorageInput: DescribeWorkingStorageInputSchema,
    DescribeWorkingStorageOutput: DescribeWorkingStorageOutputSchema,
    DiskId: DiskIdSchema,
    DiskIds: DiskIdsSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Long: LongSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribeworkingstorageModel.DescribeWorkingStorageHeaders,
      body: 'DescribeWorkingStorageInput',
      response: {
        200: 'DescribeWorkingStorageOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns information about the working storage of a gateway. This operation is only supported in the stored volumes gateway type. This operation is deprecated in cached volumes API version (20120630). Use DescribeUploadBuffer instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the DescribeUploadBuffer operation to add upload buffer to a stored volume gateway.</p> </note> <p>The response includes disk IDs that are configured as working storage, and it includes the amount of working storage allocated and used.</p>',
        operationId: 'DescribeWorkingStorage',
      },
    },
  )
