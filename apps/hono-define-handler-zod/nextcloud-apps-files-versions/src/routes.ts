import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  files: z.object({
    versioning: z.boolean(),
    version_labeling: z.boolean(),
    version_deletion: z.boolean(),
  }),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsFilesVersionsPreviewHandler = defineHandler({
  query: z.object({
    file: z.string().default('').exactOptional(),
    x: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
    y: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
    version: z.string().default('').exactOptional(),
    mimeFallback: z.stringbool().default(false).exactOptional(),
  }),
})
