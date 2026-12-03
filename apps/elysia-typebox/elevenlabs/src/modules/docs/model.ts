import { t, type UnwrapSchema } from 'elysia'

export const DocsModel = { redirect_to_mintlifyResponse200: t.Unknown() } as const

export type DocsModel = { [k in keyof typeof DocsModel]: UnwrapSchema<(typeof DocsModel)[k]> }
