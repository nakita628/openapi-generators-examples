import { Elysia, t } from 'elysia'
import { ActionCreatesmssandboxphonenumberModel } from './model'

export const actionCreatesmssandboxphonenumber = new Elysia()
  .get('/#Action=CreateSMSSandboxPhoneNumber', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesmssandboxphonenumberModel.GET_CreateSMSSandboxPhoneNumberQuery,
    headers: ActionCreatesmssandboxphonenumberModel.GET_CreateSMSSandboxPhoneNumberHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      operationId: 'GET_CreateSMSSandboxPhoneNumber',
    },
  })
  .post('/#Action=CreateSMSSandboxPhoneNumber', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesmssandboxphonenumberModel.POST_CreateSMSSandboxPhoneNumberQuery,
    headers: ActionCreatesmssandboxphonenumberModel.POST_CreateSMSSandboxPhoneNumberHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      operationId: 'POST_CreateSMSSandboxPhoneNumber',
    },
  })
