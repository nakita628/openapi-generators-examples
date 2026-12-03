import { Elysia, t } from 'elysia'
import { ActionPutscheduledupdategroupactionModel } from './model'

export const actionPutscheduledupdategroupaction = new Elysia()
  .get('/#Action=PutScheduledUpdateGroupAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutscheduledupdategroupactionModel.GET_PutScheduledUpdateGroupActionQuery,
    headers: ActionPutscheduledupdategroupactionModel.GET_PutScheduledUpdateGroupActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a scheduled scaling action for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/schedule_time.html">Scheduled scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scheduled actions for an Auto Scaling group using the <a>DescribeScheduledActions</a> API call. If you are no longer using a scheduled action, you can delete it by calling the <a>DeleteScheduledAction</a> API.</p> <p>If you try to schedule your action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
      operationId: 'GET_PutScheduledUpdateGroupAction',
    },
  })
  .post('/#Action=PutScheduledUpdateGroupAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutscheduledupdategroupactionModel.POST_PutScheduledUpdateGroupActionQuery,
    headers: ActionPutscheduledupdategroupactionModel.POST_PutScheduledUpdateGroupActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a scheduled scaling action for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/schedule_time.html">Scheduled scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scheduled actions for an Auto Scaling group using the <a>DescribeScheduledActions</a> API call. If you are no longer using a scheduled action, you can delete it by calling the <a>DeleteScheduledAction</a> API.</p> <p>If you try to schedule your action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
      operationId: 'POST_PutScheduledUpdateGroupAction',
    },
  })
