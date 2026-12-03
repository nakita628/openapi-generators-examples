import { t, type UnwrapSchema } from 'elysia'

export const ViewsModel = {
  views_id_getParams: t.Object({ view_id: t.String({ format: 'uuid' }) }),
  views_id_deleteParams: t.Object({ view_id: t.String({ format: 'uuid' }) }),
} as const

export type ViewsModel = { [k in keyof typeof ViewsModel]: UnwrapSchema<(typeof ViewsModel)[k]> }
