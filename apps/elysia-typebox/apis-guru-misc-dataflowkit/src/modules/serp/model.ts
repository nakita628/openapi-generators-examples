import { t, type UnwrapSchema } from 'elysia'

export const SerpModel = { serpResponse200: t.Object({}) } as const

export type SerpModel = { [k in keyof typeof SerpModel]: UnwrapSchema<(typeof SerpModel)[k]> }
