import { t, type UnwrapSchema } from 'elysia'

export const DeletequeuedsavingsplanModel = {
  DeleteQueuedSavingsPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteQueuedSavingsPlanBody: t.Object({
    savingsPlanId: t.String({ description: 'The ID of the Savings Plan.' }),
  }),
} as const

export type DeletequeuedsavingsplanModel = {
  [k in keyof typeof DeletequeuedsavingsplanModel]: UnwrapSchema<
    (typeof DeletequeuedsavingsplanModel)[k]
  >
}
