import { t, type UnwrapSchema } from 'elysia'

export const RevealModel = {
  story_id_revealParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_revealResponse200: t.String({
    title: 'reveal.js presenation',
    description: 'html document with reveal.js presenation of story',
  }),
} as const

export type RevealModel = { [k in keyof typeof RevealModel]: UnwrapSchema<(typeof RevealModel)[k]> }
