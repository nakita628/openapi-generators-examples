import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StorageConfigSchema = z.object({
  applicableGroups: z.array(z.string()).exactOptional(),
  applicableUsers: z.array(z.string()).exactOptional(),
  authMechanism: z.string(),
  backend: z.string(),
  backendOptions: z.record(z.string(), z.object({})),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  mountOptions: z.record(z.string(), z.object({})).exactOptional(),
  mountPoint: z.string(),
  priority: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  statusMessage: z.string().exactOptional(),
  type: z.enum(['personal', 'system']),
  userProvided: z.boolean(),
})

export type StorageConfig = z.infer<typeof StorageConfigSchema>

export const MountSchema = z.object({
  name: z.string(),
  path: z.string(),
  type: z.literal('dir'),
  backend: z.string(),
  scope: z.enum(['system', 'personal']),
  permissions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  class: z.string(),
  config: StorageConfigSchema,
})

export type Mount = z.infer<typeof MountSchema>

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

export const getOcsV2PhpAppsFilesExternalApiV1MountsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(MountSchema) }) }),
})
