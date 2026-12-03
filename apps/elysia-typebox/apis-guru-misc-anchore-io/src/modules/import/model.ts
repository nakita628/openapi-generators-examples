import { t, type UnwrapSchema } from 'elysia'

export const ImportModel = {
  import_image_archiveBody: t.Form({
    archive_file: t.File({ description: 'anchore image tar archive.' }),
  }),
} as const

export type ImportModel = { [k in keyof typeof ImportModel]: UnwrapSchema<(typeof ImportModel)[k]> }
