import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    sValidator(
      'query',
      z.object({
        shared_with_me: z.string().default('false').exactOptional(),
        reshares: z.string().default('false').exactOptional(),
        subfiles: z.string().default('false').exactOptional(),
        path: z.string().default('').exactOptional(),
        include_tags: z.string().default('false').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        path: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Path of the share' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'Permissions for the share' })
          .exactOptional(),
        shareType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Type of the share' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'The entity this should be shared with' })
          .exactOptional(),
        publicUpload: z
          .enum(['true', 'false'])
          .nullable()
          .default(null)
          .meta({ description: 'If public uploading is allowed (deprecated)' })
          .exactOptional(),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password for the share' })
          .exactOptional(),
        sendPasswordByTalk: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Send the password for the share over Talk' })
          .exactOptional(),
        expireDate: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
          })
          .exactOptional(),
        note: z.string().default('').meta({ description: 'Note for the share' }).exactOptional(),
        label: z
          .string()
          .default('')
          .meta({ description: 'Label for the share (only used in link and email)' })
          .exactOptional(),
        attributes: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Additional attributes for the share' })
          .exactOptional(),
        sendMail: z
          .enum(['false', 'true'])
          .nullable()
          .default(null)
          .meta({ description: 'Send a mail to the recipient' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ include_tags: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New password' })
          .exactOptional(),
        sendPasswordByTalk: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if the password should be send over Talk' })
          .exactOptional(),
        publicUpload: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if public uploading is allowed' })
          .exactOptional(),
        expireDate: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New expiry date' })
          .exactOptional(),
        note: z.string().nullable().default(null).meta({ description: 'New note' }).exactOptional(),
        label: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New label' })
          .exactOptional(),
        hideDownload: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if the download should be hidden' })
          .exactOptional(),
        attributes: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New additional attributes' })
          .exactOptional(),
        sendMail: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New token' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id/send-email',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .default('')
          .meta({
            description: 'the password to check against. Necessary for password protected shares.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/sharees',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        itemType: z.string().nullable().default(null).exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        perPage: z.coerce.bigint().pipe(z.int64()).default(200n).exactOptional(),
        shareType: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.coerce.bigint().pipe(z.int64()),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                ),
              ])
              .nullable()
              .default(null),
          )
          .exactOptional(),
        lookup: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended',
    sValidator(
      'query',
      z.object({
        itemType: z.string(),
        shareType: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.coerce.bigint().pipe(z.int64()),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                ),
              ])
              .nullable()
              .default(null),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/token',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
