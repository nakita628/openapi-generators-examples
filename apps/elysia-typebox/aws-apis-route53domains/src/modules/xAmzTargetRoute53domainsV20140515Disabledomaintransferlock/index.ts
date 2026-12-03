import { Elysia } from 'elysia'
import {
  DisableDomainTransferLockRequestSchema,
  DisableDomainTransferLockResponseSchema,
  DomainNameSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515DisabledomaintransferlockModel } from './model'

export const xAmzTargetRoute53domainsV20140515Disabledomaintransferlock = new Elysia()
  .model({
    DisableDomainTransferLockRequest: DisableDomainTransferLockRequestSchema,
    DisableDomainTransferLockResponse: DisableDomainTransferLockResponseSchema,
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515DisabledomaintransferlockModel.DisableDomainTransferLockHeaders,
      body: 'DisableDomainTransferLockRequest',
      response: {
        200: 'DisableDomainTransferLockResponse',
        480: 'InvalidInput',
        481: 'DuplicateRequest',
        482: 'TLDRulesViolation',
        483: 'OperationLimitExceeded',
        484: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'This operation removes the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to allow domain transfers. We recommend you refrain from performing this action unless you intend to transfer the domain to a different registrar. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
        operationId: 'DisableDomainTransferLock',
      },
    },
  )
