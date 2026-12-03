import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  files: z.object({ undelete: z.boolean(), delete_from_trash: z.boolean() }),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsFilesTrashbinPreviewHandler = defineHandler({
  query: z.object({
    fileId: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
    y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
    a: z.stringbool().default(false).exactOptional(),
  }),
})
