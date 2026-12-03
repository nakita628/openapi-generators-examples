import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserResponseSchema = type('unknown')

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

export const getExampleHandler = defineHandler({})

export const getExamplesHandler = defineHandler({})
