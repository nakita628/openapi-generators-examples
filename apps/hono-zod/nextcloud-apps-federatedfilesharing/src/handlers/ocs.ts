import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/cloud/shares',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Name of the shared resource' })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the receiver' })
          .exactOptional(),
        sharedBy: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the sender' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
        sharedByFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the sender' })
          .exactOptional(),
        ownerFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the receiver' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/reshare',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(0n)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/permissions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/accept',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/decline',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/unshare',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/revoke',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/move',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        remote_id: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
