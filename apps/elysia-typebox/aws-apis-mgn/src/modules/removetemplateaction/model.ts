import { t, type UnwrapSchema } from 'elysia'

export const RemovetemplateactionModel = {
  RemoveTemplateActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveTemplateActionBody: t.Object({
    actionID: t.String({
      pattern: '[0-9a-zA-Z]$',
      minLength: 1,
      maxLength: 64,
      description: 'Template post migration custom action ID to remove.',
    }),
    launchConfigurationTemplateID: t.String({
      pattern: '^lct-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description:
        'Launch configuration template ID of the post migration custom action to remove.',
    }),
  }),
} as const

export type RemovetemplateactionModel = {
  [k in keyof typeof RemovetemplateactionModel]: UnwrapSchema<(typeof RemovetemplateactionModel)[k]>
}
