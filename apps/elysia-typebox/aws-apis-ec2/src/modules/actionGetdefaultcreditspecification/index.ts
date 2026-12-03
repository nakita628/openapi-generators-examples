import { Elysia, t } from 'elysia'
import { ActionGetdefaultcreditspecificationModel } from './model'

export const actionGetdefaultcreditspecification = new Elysia()
  .get('/#Action=GetDefaultCreditSpecification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetdefaultcreditspecificationModel.GET_GetDefaultCreditSpecificationQuery,
    headers: ActionGetdefaultcreditspecificationModel.GET_GetDefaultCreditSpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the default credit option for CPU usage of a burstable performance instance family.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_GetDefaultCreditSpecification',
    },
  })
  .post('/#Action=GetDefaultCreditSpecification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetdefaultcreditspecificationModel.POST_GetDefaultCreditSpecificationQuery,
    headers: ActionGetdefaultcreditspecificationModel.POST_GetDefaultCreditSpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the default credit option for CPU usage of a burstable performance instance family.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_GetDefaultCreditSpecification',
    },
  })
