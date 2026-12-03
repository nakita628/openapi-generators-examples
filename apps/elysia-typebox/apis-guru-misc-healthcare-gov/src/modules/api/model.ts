import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiArticlesByMediaTypeExtensionParams: t.Object({ mediaTypeExtension: t.Literal('.json') }),
  getApiBlogByMediaTypeExtensionParams: t.Object({ mediaTypeExtension: t.Literal('.json') }),
  getApiGlossaryByMediaTypeExtensionParams: t.Object({ mediaTypeExtension: t.Literal('.json') }),
  getApiQuestionsByMediaTypeExtensionParams: t.Object({ mediaTypeExtension: t.Literal('.json') }),
  getApiStatesByMediaTypeExtensionParams: t.Object({ mediaTypeExtension: t.Literal('.json') }),
  getApiTopicsByMediaTypeExtensionParams: t.Object({ mediaTypeExtension: t.Literal('.json') }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
