import { Type, type Static } from 'typebox'

export const AttachModuleResponseSchema = Type.Object(
  {
    bot_id: Type.String({ description: 'User ID of the bot on the LINE Official Account.' }),
    scopes: Type.Array(Type.String(), {
      description: 'Permissions (scope) granted by the LINE Official Account admin.',
    }),
  },
  {
    ref: 'AttachModuleResponse',
    description: 'Attach by operation of the module channel provider',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
  },
)

export type AttachModuleResponse = Static<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
