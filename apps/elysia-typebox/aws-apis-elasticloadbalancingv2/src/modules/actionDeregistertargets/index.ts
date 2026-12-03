import { Elysia, t } from 'elysia'
import {
  PortSchema,
  TargetDescriptionSchema,
  TargetIdSchema,
  ZoneNameSchema,
} from '../../components/schemas'
import { ActionDeregistertargetsModel } from './model'

export const actionDeregistertargets = new Elysia()
  .model({
    Port: PortSchema,
    TargetDescription: TargetDescriptionSchema,
    TargetId: TargetIdSchema,
    ZoneName: ZoneNameSchema,
  })
  .get('/#Action=DeregisterTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeregistertargetsModel.GET_DeregisterTargetsQuery,
    headers: ActionDeregistertargetsModel.GET_DeregisterTargetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
      operationId: 'GET_DeregisterTargets',
    },
  })
  .post('/#Action=DeregisterTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeregistertargetsModel.POST_DeregisterTargetsQuery,
    headers: ActionDeregistertargetsModel.POST_DeregisterTargetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
      operationId: 'POST_DeregisterTargets',
    },
  })
