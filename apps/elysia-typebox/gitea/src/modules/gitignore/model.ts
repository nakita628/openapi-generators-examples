import { t, type UnwrapSchema } from 'elysia'

export const GitignoreModel = {
  listGitignoresTemplatesResponse200: t.Array(t.String()),
  getGitignoreTemplateInfoParams: t.Object({ name: t.String() }),
} as const

export type GitignoreModel = {
  [k in keyof typeof GitignoreModel]: UnwrapSchema<(typeof GitignoreModel)[k]>
}
