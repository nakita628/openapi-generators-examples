import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const wimHandler = new Hono().get(
  '/wim/status',
  describeRoute({
    description:
      'Access to status information of an existing metering change and allocation process.\n',
    operationId: 'wimstatus',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  wim_started: Type.Optional(
                    Type.Integer({
                      description: 'Starting time of process',
                      examples: [1615914297977],
                    }),
                  ),
                  wim_status: Type.Optional(
                    Type.String({
                      description: 'Latest Status',
                      examples: ['Erfolgreiche Prüfung'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'WiM Proess Informtion',
    tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ vid: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
