import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postIndexPhpAppsFederatedfilesharingCreateFederatedShareHandler = defineHandler({
  json: v.object({
    shareWith: v.pipe(v.string(), v.description('Username to share with')),
    token: v.pipe(v.string(), v.description('Token of the share')),
    password: v.pipe(v.optional(v.string(), ''), v.description('Password of the share')),
  }),
  response: v.object({ remoteUrl: v.string() }),
})

export const postOcsV2PhpCloudSharesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    remote: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Address of the remote'),
    ),
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
    name: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Name of the shared resource'),
    ),
    owner: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Display name of the receiver'),
    ),
    sharedBy: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Display name of the sender'),
    ),
    shareWith: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('ID of the user that receives the share'),
    ),
    remoteId: v.pipe(v.optional(v.nullable(v.string()), null), v.description('ID of the remote')),
    sharedByFederatedId: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Federated ID of the sender'),
    ),
    ownerFederatedId: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Federated ID of the receiver'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudSharesIdReshareHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
    shareWith: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('ID of the user that receives the share'),
    ),
    remoteId: v.pipe(
      v.optional(
        v.nullable(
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
        0n,
      ),
      v.description('ID of the remote'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ token: v.string(), remoteId: v.string() }),
    }),
  }),
})

export const postOcsV2PhpCloudSharesIdPermissionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
    permissions: v.pipe(
      v.optional(
        v.nullable(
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
        null,
      ),
      v.description('New permissions'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudSharesIdAcceptHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudSharesIdDeclineHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudSharesIdUnshareHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudSharesIdRevokeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudSharesIdMoveHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64' }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  json: v.object({
    token: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Shared secret between servers'),
    ),
    remote: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Address of the remote'),
    ),
    remote_id: v.pipe(v.optional(v.nullable(v.string()), null), v.description('ID of the remote')),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ remote: v.string(), owner: v.string() }),
    }),
  }),
})
