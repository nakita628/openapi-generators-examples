import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RealTimeDecisionSchema)),
            },
          },
          description: 'Real-Time Decision',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Real-Time Decision',
    }),
    validator(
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
    describeRoute({
      operationId: 'action_a_real_time_decision',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RealTimeDecisionSchema)),
            },
          },
          description: 'Real-Time Decision',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Action a Real-Time Decision',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          real_time_decision_id: Schema.String.annotate({
            description: 'The identifier of the Real-Time Decision.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ActionARealTimeDecisionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
