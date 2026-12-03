import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  disable_signup: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether new accounts can be created. (Valid for all providers.)',
                      examples: [false],
                    }),
                  ),
                  mailer_autoconfirm: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether new email addresses need to be confirmed before sign-in is possible.',
                      examples: [false],
                    }),
                  ),
                  phone_autoconfirm: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether new phone numbers need to be confirmed before sign-in is possible.',
                      examples: [false],
                    }),
                  ),
                  sms_provider: Type.Optional(
                    Type.String({
                      description:
                        'Which SMS provider is being used to send messages to phone numbers.',
                      examples: ['twilio'],
                    }),
                  ),
                  saml_enabled: Type.Optional(
                    Type.Boolean({
                      description: 'Whether SAML is enabled on this API server. Defaults to false.',
                      examples: [true],
                    }),
                  ),
                  external: Type.Optional(
                    Type.Object(
                      {},
                      {
                        patternProperties: { '[a-zA-Z0-9]+': Type.Boolean() },
                        description: 'Which external identity providers are enabled.',
                        examples: [{ github: true, apple: true, email: true, phone: true }],
                      },
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
