import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JobStatusSchema } from '../components'

export const v20180820Handler = new Hono()
  .get(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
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
          'x-amz-acl': v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
          ]),
          'x-amz-grant-full-control': v.string(),
          'x-amz-grant-read': v.string(),
          'x-amz-grant-read-acp': v.string(),
          'x-amz-grant-write': v.string(),
          'x-amz-grant-write-acp': v.string(),
          'x-amz-bucket-object-lock-enabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'x-amz-outpost-id': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs#x-amz-account-id',
    sValidator(
      'query',
      v.partial(
        v.object({
          jobStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(JobStatusSchema),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/create#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
        'x-amz-confirm-remove-self-bucket-access': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/delete#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs/:id#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/async-requests/mrap/:request_token#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        request_token: v.pipe(
          v.string(),
          v.regex(/arn:.+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint/:name/policyStatus#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policyStatus#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
        'x-amz-mfa': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name/policystatus#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        mrap: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/), v.maxCodePoints(200)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    sValidator(
      'param',
      v.object({
        mrap: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/), v.maxCodePoints(200)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint#x-amz-account-id',
    sValidator(
      'query',
      v.partial(
        v.object({
          bucket: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda#x-amz-account-id',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances#x-amz-account-id',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket#x-amz-account-id',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
        'x-amz-outpost-id': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens#x-amz-account-id',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/put-policy#x-amz-account-id',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs/:id/priority#x-amz-account-id&priority',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        priority: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs/:id/status#x-amz-account-id&requestedJobStatus',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        requestedJobStatus: v.picklist(['Cancelled', 'Ready']),
        statusUpdateReason: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
