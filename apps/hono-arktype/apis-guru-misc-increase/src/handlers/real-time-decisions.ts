import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ActionARealTimeDecisionParametersSchema } from '../components'

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    sValidator(
      'param',
      type({
        real_time_decision_id: type('string').describe('The identifier of the Real-Time Decision.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/real_time_decisions/:real_time_decision_id/action',
    sValidator(
      'param',
      type({
        real_time_decision_id: type('string').describe('The identifier of the Real-Time Decision.'),
      }),
    ),
    sValidator('json', ActionARealTimeDecisionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
