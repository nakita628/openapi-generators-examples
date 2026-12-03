import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  CapabilitiesV1GetFeatureFlagsResponseSchema,
  ConnectErrorSchema,
} from '../components'

export const capabilitiesV1FeatureFlagsServiceHandler = new Hono().post(
  '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
  describeRoute({
    tags: ['capabilities.v1.FeatureFlagsService'],
    summary: 'Retrieve feature flags that are enabled for a particular tenant',
    description: 'Retrieve feature flags that are enabled for a particular tenant',
    operationId: 'capabilities.v1.FeatureFlagsService.GetFeatureFlags',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CapabilitiesV1GetFeatureFlagsResponseSchema) },
        },
      },
      default: {
        description: 'Error',
        content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    }),
  ),
  validator('json', CapabilitiesV1GetFeatureFlagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
