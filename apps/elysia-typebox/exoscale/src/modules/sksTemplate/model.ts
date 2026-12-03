import { t, type UnwrapSchema } from 'elysia'

export const SksTemplateModel = {
  getActiveNodepoolTemplateParams: t.Object({
    'kube-version': t.String(),
    variant: t.UnionEnum(['standard', 'nvidia'], { default: undefined }),
  }),
  getActiveNodepoolTemplateResponse200: t.Object({
    'active-template': t.Optional(t.String({ format: 'uuid' })),
  }),
} as const

export type SksTemplateModel = {
  [k in keyof typeof SksTemplateModel]: UnwrapSchema<(typeof SksTemplateModel)[k]>
}
