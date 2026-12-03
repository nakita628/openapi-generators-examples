import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UserResponseSchema = type('unknown').configure({ ref: 'UserResponse' })

export type UserResponse = typeof UserResponseSchema.infer

export const _400ResponseRefResponse = {
  description: 'Validation failed',
  content: {
    'application/xml': {
      examples: {
        response: {
          value:
            '<?xml version="1.0" encoding="UTF-8"?><note><to>Tove</to><from>Jani</from><heading>Reminder</heading><body>Don\'t forget me this weekend!</body></note>',
        },
      },
    },
  },
}
