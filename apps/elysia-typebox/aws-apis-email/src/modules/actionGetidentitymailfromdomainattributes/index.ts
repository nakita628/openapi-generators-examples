import { Elysia, t } from 'elysia'
import { ActionGetidentitymailfromdomainattributesModel } from './model'

export const actionGetidentitymailfromdomainattributes = new Elysia()
  .get('/#Action=GetIdentityMailFromDomainAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetidentitymailfromdomainattributesModel.GET_GetIdentityMailFromDomainAttributesQuery,
    headers:
      ActionGetidentitymailfromdomainattributesModel.GET_GetIdentityMailFromDomainAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
      operationId: 'GET_GetIdentityMailFromDomainAttributes',
    },
  })
  .post('/#Action=GetIdentityMailFromDomainAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetidentitymailfromdomainattributesModel.POST_GetIdentityMailFromDomainAttributesQuery,
    headers:
      ActionGetidentitymailfromdomainattributesModel.POST_GetIdentityMailFromDomainAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
      operationId: 'POST_GetIdentityMailFromDomainAttributes',
    },
  })
