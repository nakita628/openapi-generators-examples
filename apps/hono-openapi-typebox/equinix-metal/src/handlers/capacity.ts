import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityListSchema,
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

export const capacityHandler = new Hono()
  .get(
    '/capacity',
    describeRoute({
      description: 'Returns a list of facilities and plans with their current capacity.',
      operationId: 'findCapacityForFacility',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                capacity: {
                  am6: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  da11: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  sv15: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CapacityListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: 'View capacity',
      tags: ['Capacity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/capacity',
    describeRoute({
      deprecated: true,
      description: 'Validates if a deploy can be fulfilled.',
      operationId: 'checkCapacityForFacility',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CapacityCheckPerFacilityListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Check capacity',
      tags: ['Capacity'],
    }),
    validator('json', toStandardSchemaV1(CapacityInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/capacity/metros',
    describeRoute({
      description: 'Returns a list of metros and plans with their current capacity.',
      operationId: 'findCapacityForMetro',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                capacity: {
                  am: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  da: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  dc: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CapacityListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: 'View capacity for metros',
      tags: ['Capacity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/capacity/metros',
    describeRoute({
      description: 'Validates if a deploy can be fulfilled in a metro.',
      operationId: 'checkCapacityForMetro',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CapacityCheckPerMetroListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Check capacity for a metro',
      tags: ['Capacity'],
    }),
    validator('json', toStandardSchemaV1(CapacityInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
