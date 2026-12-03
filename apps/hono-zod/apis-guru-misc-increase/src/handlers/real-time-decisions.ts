import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ActionARealTimeDecisionParametersSchema } from '../components'

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    sValidator(
      'param',
      z.object({
        real_time_decision_id: z
          .string()
          .meta({ description: 'The identifier of the Real-Time Decision.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/real_time_decisions/:real_time_decision_id/action',
    sValidator(
      'param',
      z.object({
        real_time_decision_id: z
          .string()
          .meta({ description: 'The identifier of the Real-Time Decision.' }),
      }),
    ),
    sValidator('json', ActionARealTimeDecisionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
