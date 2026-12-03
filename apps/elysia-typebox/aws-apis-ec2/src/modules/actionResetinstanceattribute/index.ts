import { Elysia, t } from 'elysia'
import { ActionResetinstanceattributeModel } from './model'

export const actionResetinstanceattribute = new Elysia()
  .get('/#Action=ResetInstanceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetinstanceattributeModel.GET_ResetInstanceAttributeQuery,
    headers: ActionResetinstanceattributeModel.GET_ResetInstanceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resets an attribute of an instance to its default value. To reset the <code>kernel</code> or <code>ramdisk</code>, the instance must be in a stopped state. To reset the <code>sourceDestCheck</code>, the instance can be either running or stopped.</p> <p>The <code>sourceDestCheck</code> attribute controls whether source/destination checking is enabled. The default value is <code>true</code>, which means checking is enabled. This value must be <code>false</code> for a NAT instance to perform NAT. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_NAT_Instance.html">NAT Instances</a> in the <i>Amazon VPC User Guide</i>.</p>',
      operationId: 'GET_ResetInstanceAttribute',
    },
  })
  .post('/#Action=ResetInstanceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetinstanceattributeModel.POST_ResetInstanceAttributeQuery,
    headers: ActionResetinstanceattributeModel.POST_ResetInstanceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resets an attribute of an instance to its default value. To reset the <code>kernel</code> or <code>ramdisk</code>, the instance must be in a stopped state. To reset the <code>sourceDestCheck</code>, the instance can be either running or stopped.</p> <p>The <code>sourceDestCheck</code> attribute controls whether source/destination checking is enabled. The default value is <code>true</code>, which means checking is enabled. This value must be <code>false</code> for a NAT instance to perform NAT. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_NAT_Instance.html">NAT Instances</a> in the <i>Amazon VPC User Guide</i>.</p>',
      operationId: 'POST_ResetInstanceAttribute',
    },
  })
