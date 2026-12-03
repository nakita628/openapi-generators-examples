import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ByoipCidrSchema,
  ByoipCidrEventSchema,
  ByoipCidrEventsSchema,
  ByoipCidrNotFoundExceptionSchema,
  ByoipCidrStateSchema,
  DeprovisionByoipCidrRequestSchema,
  DeprovisionByoipCidrResponseSchema,
  GenericStringSchema,
  IncorrectCidrStateExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DeprovisionbyoipcidrModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Deprovisionbyoipcidr = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ByoipCidr: ByoipCidrSchema,
    ByoipCidrEvent: ByoipCidrEventSchema,
    ByoipCidrEvents: ByoipCidrEventsSchema,
    ByoipCidrNotFoundException: ByoipCidrNotFoundExceptionSchema,
    ByoipCidrState: ByoipCidrStateSchema,
    DeprovisionByoipCidrRequest: DeprovisionByoipCidrRequestSchema,
    DeprovisionByoipCidrResponse: DeprovisionByoipCidrResponseSchema,
    GenericString: GenericStringSchema,
    IncorrectCidrStateException: IncorrectCidrStateExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DeprovisionbyoipcidrModel.DeprovisionByoipCidrHeaders,
      body: 'DeprovisionByoipCidrRequest',
      response: {
        200: 'DeprovisionByoipCidrResponse',
        480: 'InternalServiceErrorException',
        481: 'InvalidArgumentException',
        482: 'AccessDeniedException',
        483: 'ByoipCidrNotFoundException',
        484: 'IncorrectCidrStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Releases the specified address range that you provisioned to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. </p> <p>Before you can release an address range, you must stop advertising it by using <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/WithdrawByoipCidr.html">WithdrawByoipCidr</a> and you must not have any accelerators that are using static IP addresses allocated from its address range. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        operationId: 'DeprovisionByoipCidr',
      },
    },
  )
