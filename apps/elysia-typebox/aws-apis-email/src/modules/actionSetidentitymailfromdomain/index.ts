import { Elysia, t } from 'elysia'
import { ActionSetidentitymailfromdomainModel } from './model'

export const actionSetidentitymailfromdomain = new Elysia()
  .get('/#Action=SetIdentityMailFromDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetidentitymailfromdomainModel.GET_SetIdentityMailFromDomainQuery,
    headers: ActionSetidentitymailfromdomainModel.GET_SetIdentityMailFromDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables the custom MAIL FROM domain setup for a verified identity (an email address or a domain).</p> <important> <p>To send emails using the specified MAIL FROM domain, you must add an MX record to your MAIL FROM domain\'s DNS settings. If you want your emails to pass Sender Policy Framework (SPF) checks, you must also add or update an SPF record. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from-set.html">Amazon SES Developer Guide</a>.</p> </important> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_SetIdentityMailFromDomain',
    },
  })
  .post('/#Action=SetIdentityMailFromDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetidentitymailfromdomainModel.POST_SetIdentityMailFromDomainQuery,
    headers: ActionSetidentitymailfromdomainModel.POST_SetIdentityMailFromDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables the custom MAIL FROM domain setup for a verified identity (an email address or a domain).</p> <important> <p>To send emails using the specified MAIL FROM domain, you must add an MX record to your MAIL FROM domain\'s DNS settings. If you want your emails to pass Sender Policy Framework (SPF) checks, you must also add or update an SPF record. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from-set.html">Amazon SES Developer Guide</a>.</p> </important> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_SetIdentityMailFromDomain',
    },
  })
