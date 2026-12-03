import { Elysia } from 'elysia'
import {
  DeleteDomainRequestSchema,
  DeleteDomainResponseSchema,
  DomainNameSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  OperationIdSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515DeletedomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Deletedomain = new Elysia()
  .model({
    DeleteDomainRequest: DeleteDomainRequestSchema,
    DeleteDomainResponse: DeleteDomainResponseSchema,
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.DeleteDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515DeletedomainModel.DeleteDomainHeaders,
    body: 'DeleteDomainRequest',
    response: {
      200: 'DeleteDomainResponse',
      480: 'InvalidInput',
      481: 'DuplicateRequest',
      482: 'TLDRulesViolation',
      483: 'UnsupportedTLD',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation deletes the specified domain. This action is permanent. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-delete.html">Deleting a domain name registration</a>.</p> <p>To transfer the domain registration to another registrar, use the transfer process that’s provided by the registrar to which you want to transfer the registration. Otherwise, the following apply:</p> <ol> <li> <p>You can’t get a refund for the cost of a deleted domain registration.</p> </li> <li> <p>The registry for the top-level domain might hold the domain name for a brief time before releasing it for other users to register (varies by registry). </p> </li> <li> <p>When the registration has been deleted, we\'ll send you a confirmation to the registrant contact. The email will come from <code>noreply@domainnameverification.net</code> or <code>noreply@registrar.amazon.com</code>.</p> </li> </ol>',
      operationId: 'DeleteDomain',
    },
  })
