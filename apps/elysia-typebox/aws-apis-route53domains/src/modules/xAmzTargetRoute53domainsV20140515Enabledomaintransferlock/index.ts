import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  DuplicateRequestSchema,
  EnableDomainTransferLockRequestSchema,
  EnableDomainTransferLockResponseSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515EnabledomaintransferlockModel } from './model'

export const xAmzTargetRoute53domainsV20140515Enabledomaintransferlock = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    EnableDomainTransferLockRequest: EnableDomainTransferLockRequestSchema,
    EnableDomainTransferLockResponse: EnableDomainTransferLockResponseSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515EnabledomaintransferlockModel.EnableDomainTransferLockHeaders,
      body: 'EnableDomainTransferLockRequest',
      response: {
        200: 'EnableDomainTransferLockResponse',
        480: 'InvalidInput',
        481: 'DuplicateRequest',
        482: 'TLDRulesViolation',
        483: 'OperationLimitExceeded',
        484: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'This operation sets the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to prevent domain transfers. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
        operationId: 'EnableDomainTransferLock',
      },
    },
  )
