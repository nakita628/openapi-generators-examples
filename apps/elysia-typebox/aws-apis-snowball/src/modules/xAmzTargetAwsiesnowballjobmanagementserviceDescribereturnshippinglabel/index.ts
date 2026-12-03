import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DescribeReturnShippingLabelRequestSchema,
  DescribeReturnShippingLabelResultSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  JobIdSchema,
  ShippingLabelStatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabelModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabel = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DescribeReturnShippingLabelRequest: DescribeReturnShippingLabelRequestSchema,
    DescribeReturnShippingLabelResult: DescribeReturnShippingLabelResultSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobId: JobIdSchema,
    ShippingLabelStatus: ShippingLabelStatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabelModel.DescribeReturnShippingLabelHeaders,
      body: 'DescribeReturnShippingLabelRequest',
      response: {
        200: 'DescribeReturnShippingLabelResult',
        480: 'InvalidResourceException',
        481: 'InvalidJobStateException',
        482: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          'Information on the shipping label of a Snow device that is being returned to Amazon Web Services.',
        operationId: 'DescribeReturnShippingLabel',
      },
    },
  )
