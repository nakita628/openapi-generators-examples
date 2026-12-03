import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ActionARealTimeDecisionParametersSchema } from '../components'

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          real_time_decision_id: Schema.String.annotate({
            description: 'The identifier of the Real-Time Decision.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/real_time_decisions/:real_time_decision_id/action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          real_time_decision_id: Schema.String.annotate({
            description: 'The identifier of the Real-Time Decision.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActionARealTimeDecisionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
