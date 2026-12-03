import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ActionARealTimeDecisionParametersSchema } from '../components'

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    tbValidator(
      'param',
      Type.Object({
        real_time_decision_id: Type.String({
          description: 'The identifier of the Real-Time Decision.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/real_time_decisions/:real_time_decision_id/action',
    tbValidator(
      'param',
      Type.Object({
        real_time_decision_id: Type.String({
          description: 'The identifier of the Real-Time Decision.',
        }),
      }),
    ),
    tbValidator('json', ActionARealTimeDecisionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
