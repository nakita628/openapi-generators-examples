import { Elysia } from 'elysia'
import { CustomVisionErrorSchema, DomainSchema } from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({ CustomVisionError: CustomVisionErrorSchema, Domain: DomainSchema })
  .get('/domains', () => { throw new Error('Not implemented') }, {
    response: { 200: DomainsModel.GetDomainsResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['DomainsApi'],
      summary: 'Get a list of the available domains.',
      operationId: 'GetDomains',
    },
  })
  .get('/domains/:domainId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.GetDomainParams,
    response: { 200: 'Domain', default: 'CustomVisionError' },
    detail: {
      tags: ['DomainsApi'],
      summary: 'Get information about a specific domain.',
      operationId: 'GetDomain',
    },
  })
