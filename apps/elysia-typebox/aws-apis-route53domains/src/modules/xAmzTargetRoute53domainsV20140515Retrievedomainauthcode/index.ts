import { Elysia } from 'elysia'
import {
  DomainAuthCodeSchema,
  DomainNameSchema,
  InvalidInputSchema,
  RetrieveDomainAuthCodeRequestSchema,
  RetrieveDomainAuthCodeResponseSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515RetrievedomainauthcodeModel } from './model'

export const xAmzTargetRoute53domainsV20140515Retrievedomainauthcode = new Elysia()
  .model({
    DomainAuthCode: DomainAuthCodeSchema,
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    RetrieveDomainAuthCodeRequest: RetrieveDomainAuthCodeRequestSchema,
    RetrieveDomainAuthCodeResponse: RetrieveDomainAuthCodeResponseSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515RetrievedomainauthcodeModel.RetrieveDomainAuthCodeHeaders,
      body: 'RetrieveDomainAuthCodeRequest',
      response: {
        200: 'RetrieveDomainAuthCodeResponse',
        480: 'InvalidInput',
        481: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'This operation returns the authorization code for the domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
        operationId: 'RetrieveDomainAuthCode',
      },
    },
  )
