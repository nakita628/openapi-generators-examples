import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiCoreDtoAccountingPlanSchema, ApiCoreDtoAccountingUserSchema } from '../components'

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

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetMe',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account data',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/plan',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetMePlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account plan',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
