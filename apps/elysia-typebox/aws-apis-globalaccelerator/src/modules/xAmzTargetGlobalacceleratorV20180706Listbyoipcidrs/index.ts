import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ByoipCidrSchema,
  ByoipCidrEventSchema,
  ByoipCidrEventsSchema,
  ByoipCidrStateSchema,
  ByoipCidrsSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListByoipCidrsRequestSchema,
  ListByoipCidrsResponseSchema,
  MaxResultsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListbyoipcidrsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listbyoipcidrs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ByoipCidr: ByoipCidrSchema,
    ByoipCidrEvent: ByoipCidrEventSchema,
    ByoipCidrEvents: ByoipCidrEventsSchema,
    ByoipCidrState: ByoipCidrStateSchema,
    ByoipCidrs: ByoipCidrsSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListByoipCidrsRequest: ListByoipCidrsRequestSchema,
    ListByoipCidrsResponse: ListByoipCidrsResponseSchema,
    MaxResults: MaxResultsSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetGlobalacceleratorV20180706ListbyoipcidrsModel.ListByoipCidrsQuery,
      headers: XAmzTargetGlobalacceleratorV20180706ListbyoipcidrsModel.ListByoipCidrsHeaders,
      body: 'ListByoipCidrsRequest',
      response: {
        200: 'ListByoipCidrsResponse',
        480: 'InternalServiceErrorException',
        481: 'InvalidArgumentException',
        482: 'AccessDeniedException',
        483: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Lists the IP address ranges that were specified in calls to <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/ProvisionByoipCidr.html">ProvisionByoipCidr</a>, including the current state and a history of state changes.',
        operationId: 'ListByoipCidrs',
      },
    },
  )
