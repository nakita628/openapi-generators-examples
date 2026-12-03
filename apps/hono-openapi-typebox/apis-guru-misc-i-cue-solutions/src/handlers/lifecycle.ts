import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  PlanningLevelDataDtoSchema,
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

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    describeRoute({
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(PlanningLevelDataDtoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PlanningLevelDataDtoSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Map from old product to new product to create artifical history',
      tags: ['Product Lifecycle Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(LifecycleManyToOneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    describeRoute({
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(PlanningLevelDataDtoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PlanningLevelDataDtoSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Map from old product to new product to create artifical history',
      tags: ['Product Lifecycle Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(LifecycleOneToOneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
