import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActionARealTimeDecisionParametersSchema,
  ErrorSchema,
  RealTimeDecisionSchema,
} from '../components'

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    describeRoute({
      operationId: 'retrieve_a_real_time_decision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RealTimeDecisionSchema) } },
          description: 'Real-Time Decision',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Real-Time Decision',
    }),
    validator(
      'param',
      v.object({
        real_time_decision_id: v.pipe(
          v.string(),
          v.description('The identifier of the Real-Time Decision.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/real_time_decisions/:real_time_decision_id/action',
    describeRoute({
      operationId: 'action_a_real_time_decision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RealTimeDecisionSchema) } },
          description: 'Real-Time Decision',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Action a Real-Time Decision',
    }),
    validator(
      'param',
      v.object({
        real_time_decision_id: v.pipe(
          v.string(),
          v.description('The identifier of the Real-Time Decision.'),
        ),
      }),
    ),
    validator('json', ActionARealTimeDecisionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
