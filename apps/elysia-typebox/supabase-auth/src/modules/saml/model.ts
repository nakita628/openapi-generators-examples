import { t, type UnwrapSchema } from 'elysia'

export const SamlModel = {
  getSamlMetadataQuery: t.Object({ download: t.Optional(t.Boolean()) }),
  postSamlAcsQuery: t.Object({
    RelayState: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description:
            'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
        }),
        t.String({
          format: 'uuid',
          description:
            'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
        }),
      ]),
    ),
    SAMLArt: t.Optional(t.String()),
    SAMLResponse: t.Optional(t.String()),
  }),
  postSamlAcsResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
} as const

export type SamlModel = { [k in keyof typeof SamlModel]: UnwrapSchema<(typeof SamlModel)[k]> }
