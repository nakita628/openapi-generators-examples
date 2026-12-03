import { t, type UnwrapSchema } from 'elysia'

export const ApplyYaraRulesModel = {
  applyYaraRulesBody: t.Form({
    file: t.File({ description: 'file' }),
    is_unpacking_required: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    rules: t.ArrayQuery(t.String({ description: 'Rule as BASE-64 encoded string' }), {
      minItems: 1,
      maxItems: 10,
    }),
  }),
} as const

export type ApplyYaraRulesModel = {
  [k in keyof typeof ApplyYaraRulesModel]: UnwrapSchema<(typeof ApplyYaraRulesModel)[k]>
}
