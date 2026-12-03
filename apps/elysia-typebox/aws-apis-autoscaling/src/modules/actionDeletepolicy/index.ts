import { Elysia, t } from 'elysia'
import { ActionDeletepolicyModel } from './model'

export const actionDeletepolicy = new Elysia()
  .get('/#Action=DeletePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepolicyModel.GET_DeletePolicyQuery,
    headers: ActionDeletepolicyModel.GET_DeletePolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified scaling policy.</p> <p>Deleting either a step scaling policy or a simple scaling policy deletes the underlying alarm action, but does not delete the alarm, even if it no longer has an associated action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/deleting-scaling-policy.html">Deleting a scaling policy</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_DeletePolicy',
    },
  })
  .post('/#Action=DeletePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepolicyModel.POST_DeletePolicyQuery,
    headers: ActionDeletepolicyModel.POST_DeletePolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified scaling policy.</p> <p>Deleting either a step scaling policy or a simple scaling policy deletes the underlying alarm action, but does not delete the alarm, even if it no longer has an associated action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/deleting-scaling-policy.html">Deleting a scaling policy</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_DeletePolicy',
    },
  })
