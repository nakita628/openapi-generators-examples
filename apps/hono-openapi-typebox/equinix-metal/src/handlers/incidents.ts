import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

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

export const incidentsHandler = new Hono().get(
  '/incidents',
  describeRoute({
    description: 'Retrieve the number of incidents.',
    operationId: 'findIncidents',
    responses: {
      '200': { description: 'ok' },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve the number of incidents',
    tags: ['Incidents'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
