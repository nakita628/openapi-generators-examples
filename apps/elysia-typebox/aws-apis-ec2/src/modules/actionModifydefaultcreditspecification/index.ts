import { Elysia, t } from 'elysia'
import { ActionModifydefaultcreditspecificationModel } from './model'

export const actionModifydefaultcreditspecification = new Elysia()
  .get('/#Action=ModifyDefaultCreditSpecification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydefaultcreditspecificationModel.GET_ModifyDefaultCreditSpecificationQuery,
    headers:
      ActionModifydefaultcreditspecificationModel.GET_ModifyDefaultCreditSpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the default credit option for CPU usage of burstable performance instances. The default credit option is set at the account level per Amazon Web Services Region, and is specified per instance family. All new burstable performance instances in the account launch using the default credit option.</p> <p> <code>ModifyDefaultCreditSpecification</code> is an asynchronous operation, which works at an Amazon Web Services Region level and modifies the credit option for each Availability Zone. All zones in a Region are updated within five minutes. But if instances are launched during this operation, they might not get the new credit option until the zone is updated. To verify whether the update has occurred, you can call <code>GetDefaultCreditSpecification</code> and check <code>DefaultCreditSpecification</code> for updates.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_ModifyDefaultCreditSpecification',
    },
  })
  .post('/#Action=ModifyDefaultCreditSpecification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydefaultcreditspecificationModel.POST_ModifyDefaultCreditSpecificationQuery,
    headers:
      ActionModifydefaultcreditspecificationModel.POST_ModifyDefaultCreditSpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the default credit option for CPU usage of burstable performance instances. The default credit option is set at the account level per Amazon Web Services Region, and is specified per instance family. All new burstable performance instances in the account launch using the default credit option.</p> <p> <code>ModifyDefaultCreditSpecification</code> is an asynchronous operation, which works at an Amazon Web Services Region level and modifies the credit option for each Availability Zone. All zones in a Region are updated within five minutes. But if instances are launched during this operation, they might not get the new credit option until the zone is updated. To verify whether the update has occurred, you can call <code>GetDefaultCreditSpecification</code> and check <code>DefaultCreditSpecification</code> for updates.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_ModifyDefaultCreditSpecification',
    },
  })
