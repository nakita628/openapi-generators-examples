import { t, type UnwrapSchema } from 'elysia'

export const JournalinstructionModel = {
  GetJournalInstructionTemplateParams: t.Object({ JournalInstructionId: t.String() }),
  GetJournalInstructionTemplateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutJournalInstructionTemplateParams: t.Object({ JournalInstructionId: t.String() }),
  PutJournalInstructionTemplateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteJournalInstructionTemplateParams: t.Object({ JournalInstructionId: t.String() }),
  DeleteJournalInstructionTemplateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type JournalinstructionModel = {
  [k in keyof typeof JournalinstructionModel]: UnwrapSchema<(typeof JournalinstructionModel)[k]>
}
