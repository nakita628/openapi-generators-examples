import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const UserResponseSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: [{ user: { email: 'test@example.com', name: 'Test user name' } }],
})

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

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

export const getExampleHandler = defineHandler({})

export const getExamplesHandler = defineHandler({})
