import { Type, type Static } from 'typebox'

export const UserResponseSchema = Type.Any({
  ref: 'UserResponse',
  examples: [{ user: { email: 'test@example.com', name: 'Test user name' } }],
})

export type UserResponse = Static<typeof UserResponseSchema>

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
