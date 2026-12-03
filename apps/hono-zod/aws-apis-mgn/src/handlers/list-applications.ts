import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BooleanSchema, ApplicationIDsFilterSchema, WaveIDsFilterSchema } from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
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
  sValidator(
    'json',
    z.object({
      filters: z
        .object({
          applicationIDs: z
            .intersection(
              ApplicationIDsFilterSchema,
              z.any().meta({ description: 'Filter applications list by application ID.' }),
            )
            .exactOptional(),
          isArchived: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Filter applications list by archival status.' }),
            )
            .exactOptional(),
          waveIDs: z
            .intersection(
              WaveIDsFilterSchema,
              z.any().meta({ description: 'Filter applications list by wave ID.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Applications list filters.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'Maximum results to return when listing applications.' })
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
