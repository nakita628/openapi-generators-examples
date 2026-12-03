import { t, type UnwrapSchema } from 'elysia'

export const BadgeModel = { getBadgeQuery: t.Object({ url: t.String({ format: 'uri' }) }) } as const

export type BadgeModel = { [k in keyof typeof BadgeModel]: UnwrapSchema<(typeof BadgeModel)[k]> }
