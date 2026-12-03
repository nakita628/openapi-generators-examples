import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionARealTimeDecisionParametersSchema,
  ErrorSchema,
  RealTimeDecisionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    describeRoute({
      operationId: 'retrieve_a_real_time_decision',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RealTimeDecisionSchema)) },
          },
          description: 'Real-Time Decision',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Real-Time Decision',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          real_time_decision_id: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(RealTimeDecisionSchema)) },
          },
          description: 'Real-Time Decision',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Action a Real-Time Decision',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          real_time_decision_id: Type.String({
            description: 'The identifier of the Real-Time Decision.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ActionARealTimeDecisionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
