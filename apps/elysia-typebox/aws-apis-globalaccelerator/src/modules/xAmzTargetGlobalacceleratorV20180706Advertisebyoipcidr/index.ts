import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AdvertiseByoipCidrRequestSchema,
  AdvertiseByoipCidrResponseSchema,
  ByoipCidrSchema,
  ByoipCidrEventSchema,
  ByoipCidrEventsSchema,
  ByoipCidrNotFoundExceptionSchema,
  ByoipCidrStateSchema,
  GenericStringSchema,
  IncorrectCidrStateExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706AdvertisebyoipcidrModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Advertisebyoipcidr = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AdvertiseByoipCidrRequest: AdvertiseByoipCidrRequestSchema,
    AdvertiseByoipCidrResponse: AdvertiseByoipCidrResponseSchema,
    ByoipCidr: ByoipCidrSchema,
    ByoipCidrEvent: ByoipCidrEventSchema,
    ByoipCidrEvents: ByoipCidrEventsSchema,
    ByoipCidrNotFoundException: ByoipCidrNotFoundExceptionSchema,
    ByoipCidrState: ByoipCidrStateSchema,
    GenericString: GenericStringSchema,
    IncorrectCidrStateException: IncorrectCidrStateExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706AdvertisebyoipcidrModel.AdvertiseByoipCidrHeaders,
      body: 'AdvertiseByoipCidrRequest',
      response: {
        200: 'AdvertiseByoipCidrResponse',
        480: 'InternalServiceErrorException',
        481: 'InvalidArgumentException',
        482: 'AccessDeniedException',
        483: 'ByoipCidrNotFoundException',
        484: 'IncorrectCidrStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Advertises an IPv4 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of propagation delays. </p> <p>To stop advertising the BYOIP address range, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/WithdrawByoipCidr.html"> WithdrawByoipCidr</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        operationId: 'AdvertiseByoipCidr',
      },
    },
  )
