import { t, type UnwrapSchema } from 'elysia'

export const ModelsModel = {
  retrieveModelParams: t.Object({ model: t.String({ example: 'text-davinci-001' }) }),
  deleteModelParams: t.Object({
    model: t.String({ example: 'curie:ft-acmeco-2021-03-03-21-44-20' }),
  }),
} as const

export type ModelsModel = { [k in keyof typeof ModelsModel]: UnwrapSchema<(typeof ModelsModel)[k]> }
