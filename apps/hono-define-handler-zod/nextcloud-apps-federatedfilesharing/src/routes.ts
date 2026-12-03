import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postIndexPhpAppsFederatedfilesharingCreateFederatedShareHandler = defineHandler({
  json: z.object({
    shareWith: z.string().meta({ description: 'Username to share with' }),
    token: z.string().meta({ description: 'Token of the share' }),
    password: z.string().default('').meta({ description: 'Password of the share' }).exactOptional(),
  }),
  response: z.object({ remoteUrl: z.string() }),
})

export const postOcsV2PhpCloudSharesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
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
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudSharesIdReshareHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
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
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ token: z.string(), remoteId: z.string() }),
    }),
  }),
})

export const postOcsV2PhpCloudSharesIdPermissionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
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
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudSharesIdAcceptHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    token: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Shared secret between servers' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudSharesIdDeclineHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    token: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Shared secret between servers' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudSharesIdUnshareHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    token: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Shared secret between servers' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudSharesIdRevokeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    token: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Shared secret between servers' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudSharesIdMoveHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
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
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ remote: z.string(), owner: z.string() }),
    }),
  }),
})
