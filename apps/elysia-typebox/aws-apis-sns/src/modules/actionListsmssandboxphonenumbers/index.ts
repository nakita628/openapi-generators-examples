import { Elysia, t } from 'elysia'
import { ActionListsmssandboxphonenumbersModel } from './model'

export const actionListsmssandboxphonenumbers = new Elysia()
  .get('/#Action=ListSMSSandboxPhoneNumbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsmssandboxphonenumbersModel.GET_ListSMSSandboxPhoneNumbersQuery,
    headers: ActionListsmssandboxphonenumbersModel.GET_ListSMSSandboxPhoneNumbersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the calling Amazon Web Services account\'s current verified and pending destination phone numbers in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      operationId: 'GET_ListSMSSandboxPhoneNumbers',
    },
  })
  .post('/#Action=ListSMSSandboxPhoneNumbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsmssandboxphonenumbersModel.POST_ListSMSSandboxPhoneNumbersQuery,
    headers: ActionListsmssandboxphonenumbersModel.POST_ListSMSSandboxPhoneNumbersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the calling Amazon Web Services account\'s current verified and pending destination phone numbers in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      operationId: 'POST_ListSMSSandboxPhoneNumbers',
    },
  })
