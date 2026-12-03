import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CommissionListSchema, ErrorSchema, ReportFilterSchema } from '../components'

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

export const commissionsHandler = new Hono()
  .get(
    '/commissions',
    describeRoute({
      operationId: 'getCommissions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommissionListSchema)) },
          },
          description: 'Commissions for client.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UnauthorizedUser',
        },
      },
      summary: 'Returns a commission list of current client.',
      tags: ['Commission'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commissions',
    describeRoute({
      operationId: 'getCommissionsByFilter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommissionListSchema)) },
          },
          description: 'Commissions for client.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UnauthorizedUser',
        },
      },
      summary: 'Returns a commission list of current client.',
      tags: ['Commission'],
    }),
    validator('json', toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
