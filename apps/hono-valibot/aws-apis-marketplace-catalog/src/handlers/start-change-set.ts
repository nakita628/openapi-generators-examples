import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ChangeSchema, TagSchema } from '../components'

export const startChangeSetHandler = new Hono().post(
  '/StartChangeSet',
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
      Catalog: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        ),
      ),
      ChangeSet: v.pipe(
        v.pipe(v.array(ChangeSchema), v.minLength(1), v.maxLength(20)),
        v.description('Array of <code>change</code> object.'),
      ),
      ChangeSetName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\s+=.:@-]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
          ),
        ),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A unique token to identify the request to ensure idempotency.'),
        ),
      ),
      ChangeSetTags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
