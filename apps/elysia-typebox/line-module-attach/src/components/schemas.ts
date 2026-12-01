import { t } from 'elysia'

export const AttachModuleResponseSchema = t.Object(
  {
    bot_id: t.String({ description: 'User ID of the bot on the LINE Official Account.' }),
    scopes: t.Array(t.String(), {
      description: 'Permissions (scope) granted by the LINE Official Account admin.',
    }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
    description: 'Attach by operation of the module channel provider',
  },
)
