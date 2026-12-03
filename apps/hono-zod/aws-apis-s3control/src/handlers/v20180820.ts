import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JobStatusSchema } from '../components'

export const v20180820Handler = new Hono()
  .get(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-acl': z
          .enum(['private', 'public-read', 'public-read-write', 'authenticated-read'])
          .exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-bucket-object-lock-enabled': z.stringbool().exactOptional(),
        'x-amz-outpost-id': z.string().min(1).max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs#x-amz-account-id',
    sValidator(
      'query',
      z.object({
        jobStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JobStatusSchema),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/create#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
        'x-amz-confirm-remove-self-bucket-access': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/delete#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs/:id#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/async-requests/mrap/:request_token#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        request_token: z
          .string()
          .regex(/arn:.+/)
          .min(1)
          .max(1024),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint/:name/policyStatus#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policyStatus#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    sValidator('param', z.object({ name: z.string().min(3).max(255) })),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
        'x-amz-mfa': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
          .max(50),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name/policy#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
          .max(50),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name/policystatus#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
          .max(50),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        mrap: z
          .string()
          .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
          .max(200),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    sValidator(
      'param',
      z.object({
        mrap: z
          .string()
          .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
          .max(200),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint#x-amz-account-id',
    sValidator(
      'query',
      z.object({
        bucket: z.string().min(3).max(255).exactOptional(),
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda#x-amz-account-id',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances#x-amz-account-id',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket#x-amz-account-id',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
        'x-amz-outpost-id': z.string().min(1).max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens#x-amz-account-id',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/put-policy#x-amz-account-id',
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs/:id/priority#x-amz-account-id&priority',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        priority: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(2147483647),
        ),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs/:id/status#x-amz-account-id&requestedJobStatus',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        requestedJobStatus: z.enum(['Cancelled', 'Ready']),
        statusUpdateReason: z.string().min(1).max(256).exactOptional(),
      }),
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
        'x-amz-account-id': z
          .string()
          .regex(/^\d{12}$/)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
