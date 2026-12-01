import { Schema } from 'effect'

export const AttachModuleResponseSchema = Schema.Struct({
  bot_id: Schema.String.annotate({
    description: 'User ID of the bot on the LINE Official Account.',
  }),
  scopes: Schema.Array(Schema.String).annotate({
    description: 'Permissions (scope) granted by the LINE Official Account admin.',
  }),
})
  .annotate({
    description: 'Attach by operation of the module channel provider',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
  })
  .annotate({ identifier: 'AttachModuleResponse' })

export type AttachModuleResponse = Schema.Schema.Type<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
