import * as v from 'valibot'

export const AttachModuleResponseSchema = v.pipe(
  v.pipe(
    v.object({
      bot_id: v.pipe(v.string(), v.description('User ID of the bot on the LINE Official Account.')),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('Permissions (scope) granted by the LINE Official Account admin.'),
      ),
    }),
    v.description('Attach by operation of the module channel provider'),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
      },
    }),
  ),
  v.metadata({ ref: 'AttachModuleResponse' }),
)

export type AttachModuleResponse = v.InferOutput<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
