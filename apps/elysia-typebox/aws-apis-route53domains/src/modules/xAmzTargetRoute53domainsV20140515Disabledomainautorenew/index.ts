import { Elysia } from 'elysia'
import {
  DisableDomainAutoRenewRequestSchema,
  DisableDomainAutoRenewResponseSchema,
  DomainNameSchema,
  InvalidInputSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515DisabledomainautorenewModel } from './model'

export const xAmzTargetRoute53domainsV20140515Disabledomainautorenew = new Elysia()
  .model({
    DisableDomainAutoRenewRequest: DisableDomainAutoRenewRequestSchema,
    DisableDomainAutoRenewResponse: DisableDomainAutoRenewResponseSchema,
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515DisabledomainautorenewModel.DisableDomainAutoRenewHeaders,
      body: 'DisableDomainAutoRenewRequest',
      response: {
        200: 'DisableDomainAutoRenewResponse',
        480: 'InvalidInput',
        481: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'This operation disables automatic renewal of domain registration for the specified domain.',
        operationId: 'DisableDomainAutoRenew',
      },
    },
  )
