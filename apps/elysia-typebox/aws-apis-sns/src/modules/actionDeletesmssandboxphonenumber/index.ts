import { Elysia, t } from 'elysia'
import { ActionDeletesmssandboxphonenumberModel } from './model'

export const actionDeletesmssandboxphonenumber = new Elysia()
  .get('/#Action=DeleteSMSSandboxPhoneNumber', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesmssandboxphonenumberModel.GET_DeleteSMSSandboxPhoneNumberQuery,
    headers: ActionDeletesmssandboxphonenumberModel.GET_DeleteSMSSandboxPhoneNumberHeaders,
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
        '<p>Deletes an Amazon Web Services account\'s verified or pending phone number from the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      operationId: 'GET_DeleteSMSSandboxPhoneNumber',
    },
  })
  .post('/#Action=DeleteSMSSandboxPhoneNumber', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesmssandboxphonenumberModel.POST_DeleteSMSSandboxPhoneNumberQuery,
    headers: ActionDeletesmssandboxphonenumberModel.POST_DeleteSMSSandboxPhoneNumberHeaders,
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
        '<p>Deletes an Amazon Web Services account\'s verified or pending phone number from the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      operationId: 'POST_DeleteSMSSandboxPhoneNumber',
    },
  })
