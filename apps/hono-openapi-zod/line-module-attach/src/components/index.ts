import * as z from 'zod'

export const AttachModuleResponseSchema = z
  .object({
    bot_id: z.string().meta({ description: 'User ID of the bot on the LINE Official Account.' }),
    scopes: z
      .array(z.string())
      .meta({ description: 'Permissions (scope) granted by the LINE Official Account admin.' }),
  })
  .meta({
    description: 'Attach by operation of the module channel provider',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
  })
  .meta({ ref: 'AttachModuleResponse' })

export type AttachModuleResponse = z.infer<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
