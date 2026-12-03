import { t, type UnwrapSchema } from 'elysia'

export const JournalinstructionsModel = {
  GetJournalInstructionTemplatesHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostJournalInstructionTemplateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type JournalinstructionsModel = {
  [k in keyof typeof JournalinstructionsModel]: UnwrapSchema<(typeof JournalinstructionsModel)[k]>
}
