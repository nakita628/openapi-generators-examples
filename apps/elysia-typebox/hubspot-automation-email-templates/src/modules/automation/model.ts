import { t, type UnwrapSchema } from 'elysia'

export const AutomationModel = {
  getAutomationEmailTemplates202609AutomationEmailTemplates202609BetaQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 20,
      }),
    ),
  }),
  getAutomationEmailTemplates202609FoldersAutomationEmailTemplates202609BetaFoldersQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 20,
      }),
    ),
  }),
  getAutomationEmailTemplates202609TemplateIdAutomationEmailTemplates202609BetaTemplateIdParams:
    t.Object({
      templateId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  patchAutomationEmailTemplates202609TemplateIdAutomationEmailTemplates202609BetaTemplateIdParams:
    t.Object({
      templateId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
} as const

export type AutomationModel = {
  [k in keyof typeof AutomationModel]: UnwrapSchema<(typeof AutomationModel)[k]>
}
