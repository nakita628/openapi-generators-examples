import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema } from '../components'

export const createFleetHandler = new Hono().post(
  '/createFleet',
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
      FleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(48),
        ),
        v.description('A unique name for the fleet.'),
      ),
      DisplayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The fleet name to display.'),
        ),
      ),
      OptimizeForEndUserLocation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags to add to the resource. A tag is a key-value pair.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
