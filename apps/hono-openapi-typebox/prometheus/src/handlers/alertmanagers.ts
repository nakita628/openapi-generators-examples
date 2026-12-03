import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, AlertmanagersOutputBodySchema } from '../components'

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

export const alertmanagersHandler = new Hono().get(
  '/alertmanagers',
  describeRoute({
    tags: ['alerts'],
    summary: 'Get Alertmanager discovery',
    operationId: 'alertmanagers',
    responses: {
      '200': {
        description: 'Alertmanager targets retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AlertmanagersOutputBodySchema)),
            examples: {
              alertmanagerDiscovery: {
                summary: 'Alertmanager discovery results',
                value: {
                  data: {
                    activeAlertmanagers: [{ url: 'http://demo.prometheus.io:9093/api/v2/alerts' }],
                    droppedAlertmanagers: [],
                  },
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving Alertmanager targets.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
            examples: {
              tsdbNotReady: {
                summary: 'TSDB not ready',
                value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
              },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
