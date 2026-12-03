import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'connect-protocol-version': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.literal(1),
        )
        .meta({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Define the timeout, in ms' })
        .exactOptional(),
    }),
  ),
  validator('json', CapabilitiesV1GetFeatureFlagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
