import { Elysia, t } from 'elysia'
import { ActionSetidentitydkimenabledModel } from './model'

export const actionSetidentitydkimenabled = new Elysia()
  .get('/#Action=SetIdentityDkimEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetidentitydkimenabledModel.GET_SetIdentityDkimEnabledQuery,
    headers: ActionSetidentitydkimenabledModel.GET_SetIdentityDkimEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables Easy DKIM signing of email sent from an identity. If Easy DKIM signing is enabled for a domain, then Amazon SES uses DKIM to sign all email that it sends from addresses on that domain. If Easy DKIM signing is enabled for an email address, then Amazon SES uses DKIM to sign all email it sends from that address.</p> <note> <p>For email addresses (for example, <code>user@example.com</code>), you can only enable DKIM signing if the corresponding domain (in this case, <code>example.com</code>) has been set up to use Easy DKIM.</p> </note> <p>You can enable DKIM signing for an identity at any time after you start the verification process for the identity, even if the verification process isn\'t complete. </p> <p>You can execute this operation no more than once per second.</p> <p>For more information about Easy DKIM signing, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_SetIdentityDkimEnabled',
    },
  })
  .post('/#Action=SetIdentityDkimEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetidentitydkimenabledModel.POST_SetIdentityDkimEnabledQuery,
    headers: ActionSetidentitydkimenabledModel.POST_SetIdentityDkimEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables Easy DKIM signing of email sent from an identity. If Easy DKIM signing is enabled for a domain, then Amazon SES uses DKIM to sign all email that it sends from addresses on that domain. If Easy DKIM signing is enabled for an email address, then Amazon SES uses DKIM to sign all email it sends from that address.</p> <note> <p>For email addresses (for example, <code>user@example.com</code>), you can only enable DKIM signing if the corresponding domain (in this case, <code>example.com</code>) has been set up to use Easy DKIM.</p> </note> <p>You can enable DKIM signing for an identity at any time after you start the verification process for the identity, even if the verification process isn\'t complete. </p> <p>You can execute this operation no more than once per second.</p> <p>For more information about Easy DKIM signing, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_SetIdentityDkimEnabled',
    },
  })
