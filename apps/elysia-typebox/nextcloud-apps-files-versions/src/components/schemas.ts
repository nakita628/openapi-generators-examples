import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  files: t.Object({
    versioning: t.Boolean(),
    version_labeling: t.Boolean(),
    version_deletion: t.Boolean(),
  }),
})
