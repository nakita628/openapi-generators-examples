import { Elysia, t } from 'elysia'
import {
  InstanceCreditSpecificationRequestSchema,
  InstanceIdSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyinstancecreditspecificationModel } from './model'

export const actionModifyinstancecreditspecification = new Elysia()
  .model({
    InstanceCreditSpecificationRequest: InstanceCreditSpecificationRequestSchema,
    InstanceId: InstanceIdSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyInstanceCreditSpecification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstancecreditspecificationModel.GET_ModifyInstanceCreditSpecificationQuery,
    headers:
      ActionModifyinstancecreditspecificationModel.GET_ModifyInstanceCreditSpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are <code>standard</code> and <code>unlimited</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_ModifyInstanceCreditSpecification',
    },
  })
  .post('/#Action=ModifyInstanceCreditSpecification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstancecreditspecificationModel.POST_ModifyInstanceCreditSpecificationQuery,
    headers:
      ActionModifyinstancecreditspecificationModel.POST_ModifyInstanceCreditSpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are <code>standard</code> and <code>unlimited</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_ModifyInstanceCreditSpecification',
    },
  })
