import { t, type UnwrapSchema } from 'elysia'

export const EmailsModel = {
  findEmailByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateEmailParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteEmailParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type EmailsModel = { [k in keyof typeof EmailsModel]: UnwrapSchema<(typeof EmailsModel)[k]> }
