import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ImpactBreakdownSchema,
  ImpactValueWithUnitSchema,
  ImpactErrorResponseSchema,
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

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    describeRoute({
      tags: [],
      responses: {
        '200': {
          description: 'Impact estimate',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ impact: Type.Record(Type.String(), ImpactValueWithUnitSchema) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request (e.g. product does not exist)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImpactErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImpactErrorResponseSchema)) },
          },
        },
      },
      description: '',
      summary: 'Return an estimate of the impact of a given usage',
      operationId: 'get-impact-estimate',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ sku: Type.String(), metadata: Type.Optional(Type.Object({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    describeRoute({
      tags: [],
      responses: {
        '200': {
          description: 'Environmental impact report',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImpactBreakdownSchema)) },
          },
        },
        '400': {
          description: 'Invalid request (e.g. to date before from date)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImpactErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImpactErrorResponseSchema)) },
          },
        },
      },
      description: '',
      summary: 'Return an environmental impact report for the given period',
      operationId: 'get-impact-report',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ from: Type.Optional(Type.String()), to: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
