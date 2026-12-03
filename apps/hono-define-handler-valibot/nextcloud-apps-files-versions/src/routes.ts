import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  files: v.object({
    versioning: v.boolean(),
    version_labeling: v.boolean(),
    version_deletion: v.boolean(),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsFilesVersionsPreviewHandler = defineHandler({
  query: v.object({
    file: v.optional(v.string(), ''),
    x: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '44',
    ),
    y: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '44',
    ),
    version: v.optional(v.string(), ''),
    mimeFallback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})
