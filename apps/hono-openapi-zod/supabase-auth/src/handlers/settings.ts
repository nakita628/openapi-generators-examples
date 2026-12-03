import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const settingsHandler = new Hono().get(
  '/settings',
  describeRoute({
    summary: 'Retrieve some of the public settings of the server.',
    description:
      'Use this endpoint to configure parts of any authentication UIs depending on the configured settings.\n',
    tags: ['general'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'Currently applicable settings of the server.\n',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                disable_signup: z
                  .boolean()
                  .meta({
                    description: 'Whether new accounts can be created. (Valid for all providers.)',
                    examples: [false],
                  })
                  .exactOptional(),
                mailer_autoconfirm: z
                  .boolean()
                  .meta({
                    description:
                      'Whether new email addresses need to be confirmed before sign-in is possible.',
                    examples: [false],
                  })
                  .exactOptional(),
                phone_autoconfirm: z
                  .boolean()
                  .meta({
                    description:
                      'Whether new phone numbers need to be confirmed before sign-in is possible.',
                    examples: [false],
                  })
                  .exactOptional(),
                sms_provider: z
                  .string()
                  .meta({
                    description:
                      'Which SMS provider is being used to send messages to phone numbers.',
                    examples: ['twilio'],
                  })
                  .exactOptional(),
                saml_enabled: z
                  .boolean()
                  .meta({
                    description: 'Whether SAML is enabled on this API server. Defaults to false.',
                    examples: [true],
                  })
                  .exactOptional(),
                external: z
                  .looseObject({})
                  .refine((val) =>
                    Object.entries(val).every(
                      ([key, value]) =>
                        !new RegExp('[a-zA-Z0-9]+').test(key) ||
                        z.boolean().safeParse(value).success,
                    ),
                  )
                  .meta({
                    description: 'Which external identity providers are enabled.',
                    examples: [{ github: true, apple: true, email: true, phone: true }],
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
