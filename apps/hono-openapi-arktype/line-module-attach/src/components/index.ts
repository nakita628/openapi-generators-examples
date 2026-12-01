import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AttachModuleResponseSchema = type({
  bot_id: type('string').describe('User ID of the bot on the LINE Official Account.'),
  scopes: type('string[]').describe(
    'Permissions (scope) granted by the LINE Official Account admin.',
  ),
})
  .describe('Attach by operation of the module channel provider')
  .configure({ ref: 'AttachModuleResponse' })

export type AttachModuleResponse = typeof AttachModuleResponseSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
