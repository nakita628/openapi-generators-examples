import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const samlHandler = new Hono()
  .get(
    '/saml/metadata',
    tbValidator(
      'query',
      Type.Object({
        download: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saml/acs',
    tbValidator(
      'query',
      Type.Object({
        RelayState: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description:
                'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
            }),
            Type.String({
              format: 'uuid',
              description:
                'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
            }),
          ]),
        ),
        SAMLArt: Type.Optional(Type.String()),
        SAMLResponse: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
