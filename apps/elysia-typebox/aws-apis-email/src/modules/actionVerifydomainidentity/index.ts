import { Elysia, t } from 'elysia'
import { ActionVerifydomainidentityModel } from './model'

export const actionVerifydomainidentity = new Elysia()
  .get('/#Action=VerifyDomainIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionVerifydomainidentityModel.GET_VerifyDomainIdentityQuery,
    headers: ActionVerifydomainidentityModel.GET_VerifyDomainIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds a domain to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. For more information about verifying domains, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_VerifyDomainIdentity',
    },
  })
  .post('/#Action=VerifyDomainIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionVerifydomainidentityModel.POST_VerifyDomainIdentityQuery,
    headers: ActionVerifydomainidentityModel.POST_VerifyDomainIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds a domain to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. For more information about verifying domains, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_VerifyDomainIdentity',
    },
  })
