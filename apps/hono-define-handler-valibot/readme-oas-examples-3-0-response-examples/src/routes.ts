import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserResponseSchema = v.pipe(
  v.any(),
  v.metadata({ examples: [{ user: { email: 'test@example.com', name: 'Test user name' } }] }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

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
