import { t, type UnwrapSchema } from 'elysia'

export const GeneratePartialYaraRulesModel = {
  generatePartialYaraRuleBody: t.Form({
    file: t.File({ description: 'file' }),
    is_unpacking_required: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    minimum_string_length: t.Optional(t.String()),
    strings_to_ignore: t.Optional(t.ArrayQuery(t.String(), { minItems: 0, maxItems: 1000 })),
  }),
} as const

export type GeneratePartialYaraRulesModel = {
  [k in keyof typeof GeneratePartialYaraRulesModel]: UnwrapSchema<
    (typeof GeneratePartialYaraRulesModel)[k]
  >
}
