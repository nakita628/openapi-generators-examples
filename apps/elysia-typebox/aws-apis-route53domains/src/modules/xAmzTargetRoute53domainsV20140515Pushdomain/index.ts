import { Elysia, t } from 'elysia'
import {
  DomainNameSchema,
  InvalidInputSchema,
  LabelSchema,
  OperationLimitExceededSchema,
  PushDomainRequestSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515PushdomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Pushdomain = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    Label: LabelSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    PushDomainRequest: PushDomainRequestSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.PushDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515PushdomainModel.PushDomainHeaders,
    body: 'PushDomainRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInput',
      481: 'OperationLimitExceeded',
      482: 'UnsupportedTLD',
    },
    detail: {
      tags: [],
      description:
        '<p> Moves a domain from Amazon Web Services to another registrar. </p> <p>Supported actions:</p> <ul> <li> <p>Changes the IPS tags of a .uk domain, and pushes it to transit. Transit means that the domain is ready to be transferred to another registrar.</p> </li> </ul>',
      operationId: 'PushDomain',
    },
  })
