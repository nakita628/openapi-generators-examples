import { Elysia } from 'elysia'
import {
  ChapCredentialsSchema,
  ChapInfoSchema,
  ChapSecretSchema,
  DescribeChapCredentialsInputSchema,
  DescribeChapCredentialsOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  IqnNameSchema,
  TargetARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribechapcredentialsModel } from './model'

export const xAmzTargetStoragegateway20130630Describechapcredentials = new Elysia()
  .model({
    ChapCredentials: ChapCredentialsSchema,
    ChapInfo: ChapInfoSchema,
    ChapSecret: ChapSecretSchema,
    DescribeChapCredentialsInput: DescribeChapCredentialsInputSchema,
    DescribeChapCredentialsOutput: DescribeChapCredentialsOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    IqnName: IqnNameSchema,
    TargetARN: TargetARNSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribechapcredentialsModel.DescribeChapCredentialsHeaders,
      body: 'DescribeChapCredentialsInput',
      response: {
        200: 'DescribeChapCredentialsOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types.',
        operationId: 'DescribeChapCredentials',
      },
    },
  )
