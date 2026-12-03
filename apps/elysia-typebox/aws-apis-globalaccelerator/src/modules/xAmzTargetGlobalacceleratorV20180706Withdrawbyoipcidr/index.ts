import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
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
  WithdrawByoipCidrRequestSchema,
  WithdrawByoipCidrResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706WithdrawbyoipcidrModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Withdrawbyoipcidr = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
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
    WithdrawByoipCidrRequest: WithdrawByoipCidrRequestSchema,
    WithdrawByoipCidrResponse: WithdrawByoipCidrResponseSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706WithdrawbyoipcidrModel.WithdrawByoipCidrHeaders,
    body: 'WithdrawByoipCidrRequest',
    response: {
      200: 'WithdrawByoipCidrResponse',
      480: 'InternalServiceErrorException',
      481: 'InvalidArgumentException',
      482: 'AccessDeniedException',
      483: 'ByoipCidrNotFoundException',
      484: 'IncorrectCidrStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops advertising an address range that is provisioned as an address pool. You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of propagation delays.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
      operationId: 'WithdrawByoipCidr',
    },
  })
