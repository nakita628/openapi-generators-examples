import { Elysia, t } from 'elysia'
import {
  AutoScalingGroupDesiredCapacitySchema,
  AutoScalingGroupMaxSizeSchema,
  AutoScalingGroupMinSizeSchema,
  ScheduledUpdateGroupActionRequestSchema,
  TimestampTypeSchema,
  XmlStringMaxLen255Schema,
} from '../../components/schemas'
import { ActionBatchputscheduledupdategroupactionModel } from './model'

export const actionBatchputscheduledupdategroupaction = new Elysia()
  .model({
    AutoScalingGroupDesiredCapacity: AutoScalingGroupDesiredCapacitySchema,
    AutoScalingGroupMaxSize: AutoScalingGroupMaxSizeSchema,
    AutoScalingGroupMinSize: AutoScalingGroupMinSizeSchema,
    ScheduledUpdateGroupActionRequest: ScheduledUpdateGroupActionRequestSchema,
    TimestampType: TimestampTypeSchema,
    XmlStringMaxLen255: XmlStringMaxLen255Schema,
  })
  .get('/#Action=BatchPutScheduledUpdateGroupAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionBatchputscheduledupdategroupactionModel.GET_BatchPutScheduledUpdateGroupActionQuery,
    headers:
      ActionBatchputscheduledupdategroupactionModel.GET_BatchPutScheduledUpdateGroupActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
      operationId: 'GET_BatchPutScheduledUpdateGroupAction',
    },
  })
  .post('/#Action=BatchPutScheduledUpdateGroupAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionBatchputscheduledupdategroupactionModel.POST_BatchPutScheduledUpdateGroupActionQuery,
    headers:
      ActionBatchputscheduledupdategroupactionModel.POST_BatchPutScheduledUpdateGroupActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
      operationId: 'POST_BatchPutScheduledUpdateGroupAction',
    },
  })
