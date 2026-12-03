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

export const statusHandler = new Hono()
  .get(
    '/status',
    describeRoute({
      summary: 'Get Overseerr status',
      description: 'Returns the current Overseerr status in a JSON object.',
      security: [],
      tags: ['public'],
      responses: {
        '200': {
          description: 'Returned status',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    version: Type.Optional(Type.String({ examples: ['1.0.0'] })),
                    commitTag: Type.Optional(Type.String()),
                    updateAvailable: Type.Optional(Type.Boolean()),
                    commitsBehind: Type.Optional(Type.Number()),
                    restartRequired: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/appdata',
    describeRoute({
      summary: 'Get application data volume status',
      description:
        'For Docker installs, returns whether or not the volume mount was configured properly. Always returns true for non-Docker installs.',
      security: [],
      tags: ['public'],
      responses: {
        '200': {
          description: 'Application data volume status and path',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    appData: Type.Optional(Type.Boolean({ examples: [true] })),
                    appDataPath: Type.Optional(Type.String({ examples: ['/app/config'] })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
