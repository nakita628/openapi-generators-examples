import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TesServiceInfoSchema } from '../components'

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

export const serviceInfoHandler = new Hono().get(
  '/service-info',
  describeRoute({
    tags: ['TaskService'],
    summary: 'GetServiceInfo',
    description:
      'Provides information about the service, this structure is based on the\nstandardized GA4GH service info structure. In addition, this endpoint\nwill also provide information about customized storage endpoints offered\nby the TES server.',
    operationId: 'GetServiceInfo',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TesServiceInfoSchema)) },
        },
      },
    },
    security: [{ BearerAuth: [] }, { BasicAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
