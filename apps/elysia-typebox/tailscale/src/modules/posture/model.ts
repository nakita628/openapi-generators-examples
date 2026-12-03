import { t, type UnwrapSchema } from 'elysia'

export const PostureModel = {
  getPostureIntegrationParams: t.Object({ id: t.String({ example: 'p56wQiqrn7mfDEVEL' }) }),
  deletePostureIntegrationParams: t.Object({ id: t.String({ example: 'p56wQiqrn7mfDEVEL' }) }),
  updatePostureIntegrationParams: t.Object({ id: t.String({ example: 'p56wQiqrn7mfDEVEL' }) }),
} as const

export type PostureModel = {
  [k in keyof typeof PostureModel]: UnwrapSchema<(typeof PostureModel)[k]>
}
