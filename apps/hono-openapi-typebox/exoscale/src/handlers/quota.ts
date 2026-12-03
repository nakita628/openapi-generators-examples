import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { QuotaSchema } from '../components'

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

export const quotaHandler = new Hono()
  .get(
    '/quota/:entity',
    describeRoute({
      tags: ['quotas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotaSchema)) } },
        },
      },
      description: '',
      summary: 'Retrieve Resource Quota',
      operationId: 'get-quota',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ entity: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quota',
    describeRoute({
      tags: ['quotas', 'ccm'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ quotas: Type.Optional(Type.Array(QuotaSchema)) })),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Organization Quotas',
      operationId: 'list-quotas',
    }),
    (c) => { throw new Error('Not implemented') },
  )
