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

export const livezHandler = new Hono().get(
  '/livez',
  describeRoute({
    summary: 'Kubernetes livez endpoint',
    description:
      'Kubernetes liveness probe. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/healthz`. A failure indicates the process is unresponsive and should be restarted.',
    operationId: 'livez',
    tags: ['Service'],
    responses: {
      '200': {
        description: 'Healthz response',
        content: {
          'text/plain': {
            schema: resolver(
              toStandardSchemaV1(Type.String({ examples: ['healthz check passed'] })),
            ),
          },
        },
      },
      '4XX': { description: 'error' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
