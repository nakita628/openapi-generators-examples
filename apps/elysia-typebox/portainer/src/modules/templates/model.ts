import { t, type UnwrapSchema } from 'elysia'

export const TemplatesModel = {
  TemplateFileParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  HelmRepoSearchQuery: t.Object({
    repo: t.String(),
    chart: t.Optional(t.String()),
    useCache: t.Optional(t.String()),
  }),
  HelmRepoSearchResponse200: t.String(),
  HelmShowParams: t.Object({ command: t.String() }),
  HelmShowQuery: t.Object({
    repo: t.Optional(t.String()),
    chart: t.String(),
    version: t.Optional(t.String()),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
