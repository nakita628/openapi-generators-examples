import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  files: t.Object({ undelete: t.Boolean(), delete_from_trash: t.Boolean() }),
})
