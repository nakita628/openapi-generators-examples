import { t, type UnwrapSchema } from 'elysia'

export const DbaasTaskModel = {
  getDbaasTaskParams: t.Object({
    service: t.String({ minLength: 0, maxLength: 63 }),
    id: t.String({ format: 'uuid' }),
  }),
} as const

export type DbaasTaskModel = {
  [k in keyof typeof DbaasTaskModel]: UnwrapSchema<(typeof DbaasTaskModel)[k]>
}
