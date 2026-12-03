import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RegionMapInputValueSchema, TagValueSchema } from '../components'

export const createReplicationSetHandler = new Hono().post(
  '/createReplicationSet',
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
    v.object({
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        ),
      ),
      regions: v.pipe(
        v.record(v.string(), RegionMapInputValueSchema),
        v.description(
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('A list of tags to add to the replication set.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
