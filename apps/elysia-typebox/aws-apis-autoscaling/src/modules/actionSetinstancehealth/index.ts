import { Elysia, t } from 'elysia'
import { ActionSetinstancehealthModel } from './model'

export const actionSetinstancehealth = new Elysia()
  .get('/#Action=SetInstanceHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetinstancehealthModel.GET_SetInstanceHealthQuery,
    headers: ActionSetinstancehealthModel.GET_SetInstanceHealthHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the health status of the specified instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_SetInstanceHealth',
    },
  })
  .post('/#Action=SetInstanceHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetinstancehealthModel.POST_SetInstanceHealthQuery,
    headers: ActionSetinstancehealthModel.POST_SetInstanceHealthHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the health status of the specified instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_SetInstanceHealth',
    },
  })
