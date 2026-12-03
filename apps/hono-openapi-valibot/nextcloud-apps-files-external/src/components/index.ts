import * as v from 'valibot'

export const StorageConfigSchema = v.pipe(
  v.object({
    applicableGroups: v.optional(v.array(v.string())),
    applicableUsers: v.optional(v.array(v.string())),
    authMechanism: v.string(),
    backend: v.string(),
    backendOptions: v.record(v.string(), v.object({})),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    mountOptions: v.optional(v.record(v.string(), v.object({}))),
    mountPoint: v.string(),
    priority: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    statusMessage: v.optional(v.string()),
    type: v.picklist(['personal', 'system']),
    userProvided: v.boolean(),
  }),
  v.metadata({ ref: 'StorageConfig' }),
)

export type StorageConfig = v.InferOutput<typeof StorageConfigSchema>

export const MountSchema = v.pipe(
  v.object({
    name: v.string(),
    path: v.string(),
    type: v.literal('dir'),
    backend: v.string(),
    scope: v.picklist(['system', 'personal']),
    permissions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    class: v.string(),
    config: StorageConfigSchema,
  }),
  v.metadata({ ref: 'Mount' }),
)

export type Mount = v.InferOutput<typeof MountSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
