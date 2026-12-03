import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BooleanSchema, ApplicationIDsFilterSchema, WaveIDsFilterSchema } from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        filters: v.pipe(
          v.partial(
            v.object({
              applicationIDs: v.intersect([
                ApplicationIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter applications list by application ID.')),
              ]),
              isArchived: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Filter applications list by archival status.')),
              ]),
              waveIDs: v.intersect([
                WaveIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter applications list by wave ID.')),
              ]),
            }),
          ),
          v.description('Applications list filters.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Maximum results to return when listing applications.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('Request next token.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
