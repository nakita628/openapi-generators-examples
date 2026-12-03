import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MetricsSchema,
  MetricsEndpointsSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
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

export const metricsHandler = new Hono()
  .get(
    '/metrics',
    describeRoute({
      tags: ['Metrics'],
      summary: 'Blockfrost usage metrics',
      description: 'History of your Blockfrost usage metrics in the past 30 days.',
      responses: {
        '200': {
          description: 'Return the last 30 days of metrics',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MetricsSchema)) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/endpoints',
    describeRoute({
      tags: ['Metrics'],
      summary: 'Blockfrost endpoint usage metrics',
      description: 'History of your Blockfrost usage metrics per endpoint in the past 30 days.\n',
      responses: {
        '200': {
          description: 'Return the last 30 days of metrics',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MetricsEndpointsSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
