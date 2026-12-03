import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeliveryPredictionPayloadSchema,
  DeliveryPredictionResponseSchema,
  ErrorSchema,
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

export const mlHandler = new Hono().post(
  '/ml/delivery-prediction',
  describeRoute({
    description: 'Get a delivery prediction for a project',
    operationId: 'getDeliveryPrediction',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeliveryPredictionResponseSchema)),
          },
        },
        description: 'Prediction and its probability',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'MissingParameter',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'ProjectNotFound',
      },
    },
    summary: 'Get a delivery prediction for a project',
    tags: ['MachineLearning'],
  }),
  validator('json', toStandardSchemaV1(DeliveryPredictionPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
