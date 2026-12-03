import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionSetsmsattributesModel } from './model'

export const actionSetsmsattributes = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=SetSMSAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsmsattributesModel.GET_SetSMSAttributesQuery,
    headers: ActionSetsmsattributesModel.GET_SetSMSAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports.</p> <p>You can override some of these settings for a single message when you use the <code>Publish</code> action with the <code>MessageAttributes.entry.N</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide</i>.</p> <note> <p>To use this operation, you must grant the Amazon SNS service principal (<code>sns.amazonaws.com</code>) permission to perform the <code>s3:ListBucket</code> action. </p> </note>',
      operationId: 'GET_SetSMSAttributes',
    },
  })
  .post('/#Action=SetSMSAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsmsattributesModel.POST_SetSMSAttributesQuery,
    headers: ActionSetsmsattributesModel.POST_SetSMSAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports.</p> <p>You can override some of these settings for a single message when you use the <code>Publish</code> action with the <code>MessageAttributes.entry.N</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide</i>.</p> <note> <p>To use this operation, you must grant the Amazon SNS service principal (<code>sns.amazonaws.com</code>) permission to perform the <code>s3:ListBucket</code> action. </p> </note>',
      operationId: 'POST_SetSMSAttributes',
    },
  })
