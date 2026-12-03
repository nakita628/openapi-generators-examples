import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  story_id_publicParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_publicResponse200: t.String({
    title: 'reveal.js presenation',
    description: 'html document with reveal.js presenation of story',
  }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
