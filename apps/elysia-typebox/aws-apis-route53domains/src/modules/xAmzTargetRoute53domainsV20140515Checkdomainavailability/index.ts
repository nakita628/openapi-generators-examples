import { Elysia } from 'elysia'
import {
  CheckDomainAvailabilityRequestSchema,
  CheckDomainAvailabilityResponseSchema,
  DomainAvailabilitySchema,
  DomainNameSchema,
  InvalidInputSchema,
  LangCodeSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515CheckdomainavailabilityModel } from './model'

export const xAmzTargetRoute53domainsV20140515Checkdomainavailability = new Elysia()
  .model({
    CheckDomainAvailabilityRequest: CheckDomainAvailabilityRequestSchema,
    CheckDomainAvailabilityResponse: CheckDomainAvailabilityResponseSchema,
    DomainAvailability: DomainAvailabilitySchema,
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    LangCode: LangCodeSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515CheckdomainavailabilityModel.CheckDomainAvailabilityHeaders,
      body: 'CheckDomainAvailabilityRequest',
      response: {
        200: 'CheckDomainAvailabilityResponse',
        480: 'InvalidInput',
        481: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name.',
        operationId: 'CheckDomainAvailability',
      },
    },
  )
