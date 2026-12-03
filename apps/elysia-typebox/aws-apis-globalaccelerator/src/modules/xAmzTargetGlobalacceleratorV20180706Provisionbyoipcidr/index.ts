import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ByoipCidrSchema,
  ByoipCidrEventSchema,
  ByoipCidrEventsSchema,
  ByoipCidrStateSchema,
  CidrAuthorizationContextSchema,
  GenericStringSchema,
  IncorrectCidrStateExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ProvisionByoipCidrRequestSchema,
  ProvisionByoipCidrResponseSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ProvisionbyoipcidrModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Provisionbyoipcidr = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ByoipCidr: ByoipCidrSchema,
    ByoipCidrEvent: ByoipCidrEventSchema,
    ByoipCidrEvents: ByoipCidrEventsSchema,
    ByoipCidrState: ByoipCidrStateSchema,
    CidrAuthorizationContext: CidrAuthorizationContextSchema,
    GenericString: GenericStringSchema,
    IncorrectCidrStateException: IncorrectCidrStateExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProvisionByoipCidrRequest: ProvisionByoipCidrRequestSchema,
    ProvisionByoipCidrResponse: ProvisionByoipCidrResponseSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706ProvisionbyoipcidrModel.ProvisionByoipCidrHeaders,
      body: 'ProvisionByoipCidrRequest',
      response: {
        200: 'ProvisionByoipCidrResponse',
        480: 'InternalServiceErrorException',
        481: 'InvalidArgumentException',
        482: 'LimitExceededException',
        483: 'AccessDeniedException',
        484: 'IncorrectCidrStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provisions an IP address range to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised using <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/AdvertiseByoipCidr.html"> AdvertiseByoipCidr</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        operationId: 'ProvisionByoipCidr',
      },
    },
  )
