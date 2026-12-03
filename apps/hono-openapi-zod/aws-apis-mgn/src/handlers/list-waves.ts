import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  BooleanSchema,
  WaveIDsFilterSchema,
  ListWavesResponseSchema,
} from '../components'

export const listWavesHandler = new Hono().post(
  '/ListWaves',
  describeRoute({
    operationId: 'ListWaves',
    description: 'Retrieves all waves or multiple waves by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWavesResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      filters: z
        .object({
          isArchived: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Filter waves list by archival status.' }),
            )
            .exactOptional(),
          waveIDs: z
            .intersection(
              WaveIDsFilterSchema,
              z.any().meta({ description: 'Filter waves list by wave ID.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Waves list filters.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'Maximum results to return when listing waves.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'Request next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
