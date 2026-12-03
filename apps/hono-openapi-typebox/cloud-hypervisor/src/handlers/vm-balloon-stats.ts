import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BalloonStatsResponseSchema } from '../components'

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

export const vmBalloonStatsHandler = new Hono().get(
  '/vm.balloon-stats',
  describeRoute({
    summary: 'Get cached statistics from the virtio-balloon device',
    responses: {
      '200': {
        description: 'Most recently reported virtio-balloon statistics',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BalloonStatsResponseSchema)) },
        },
      },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
      '500': {
        description:
          'The statistics could not be retrieved, e.g. the statistics feature was not negotiated with the guest driver.',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
