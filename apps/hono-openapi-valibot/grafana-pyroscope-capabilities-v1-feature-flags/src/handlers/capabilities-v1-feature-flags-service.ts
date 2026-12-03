import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'connect-protocol-version': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        v.description('Define the version of the Connect protocol'),
      ),
      'connect-timeout-ms': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Define the timeout, in ms'),
        ),
      ),
    }),
  ),
  validator('json', CapabilitiesV1GetFeatureFlagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
