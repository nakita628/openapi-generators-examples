import { t, type UnwrapSchema } from 'elysia'

export const FunctionsModel = {
  getFunctionDryrunParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createFunctionDeploymentResponse409: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(
          t.UnionEnum(['template_already_deployed', 'ambiguous_function'], { default: undefined }),
        ),
        message: t.Optional(t.String()),
      }),
    ),
  }),
  getFunctionDeploymentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type FunctionsModel = {
  [k in keyof typeof FunctionsModel]: UnwrapSchema<(typeof FunctionsModel)[k]>
}
