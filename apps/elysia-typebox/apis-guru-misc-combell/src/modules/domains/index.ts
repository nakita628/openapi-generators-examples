import { Elysia, t } from 'elysia'
import {
  DomainSchema,
  DomainDetailSchema,
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  ExtraFieldSchema,
  NameServerSchema,
  RegisterDomainSchema,
  RegistrantSchema,
  RegistrantInputSchema,
  TransferDomainSchema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    Domain: DomainSchema,
    DomainDetail: DomainDetailSchema,
    EditDomainWillRenewRequest: EditDomainWillRenewRequestSchema,
    EditNameServers: EditNameServersSchema,
    ExtraField: ExtraFieldSchema,
    NameServer: NameServerSchema,
    RegisterDomain: RegisterDomainSchema,
    Registrant: RegistrantSchema,
    RegistrantInput: RegistrantInputSchema,
    TransferDomain: TransferDomainSchema,
  })
  .get('/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.GetDomainsQuery,
    response: { 200: DomainsModel.GetDomainsResponse200 },
    detail: { tags: ['Domains'], summary: 'Overviews of domains', operationId: 'GetDomains' },
  })
  .post('/domains/registrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterDomain',
    response: { 202: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: 'Register a domain',
      description:
        "Registers an available domain.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      operationId: 'Register',
    },
  })
  .post('/domains/transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferDomain',
    response: { 202: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: 'Transfer a domain',
      description:
        "Transfers a domain with a transfer authorization code.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      operationId: 'Transfer',
    },
  })
  .get('/domains/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.GetDomainParams,
    query: DomainsModel.GetDomainQuery,
    response: { 200: 'DomainDetail' },
    detail: { tags: ['Domains'], summary: 'Details of a domain', operationId: 'GetDomain' },
  })
  .put('/domains/:domainName/nameservers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.EditNameServersParams,
    query: DomainsModel.EditNameServersQuery,
    body: 'EditNameServers',
    response: { 204: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: 'Edit domain name servers',
      operationId: 'EditNameServers',
    },
  })
  .put('/domains/:domainName/renew', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.ConfigureDomainParams,
    query: DomainsModel.ConfigureDomainQuery,
    body: 'EditDomainWillRenewRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: 'Edit domain name renew state',
      description:
        "Allowed if can_toggle_renew is true on the domain detail:<br /><ul><li>If there are no unpaid invoices for the domain name anymore.</li><li>If the renewal won't start within 1 month.</li></ul>\r\nAllowed if the requesting user has the finance role.",
      operationId: 'ConfigureDomain',
    },
  })
