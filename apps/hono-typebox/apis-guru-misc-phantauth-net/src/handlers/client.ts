import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const clientHandler = new Hono()
  .post(
    '/client',
    tbValidator(
      'json',
      Type.Object(
        {
          '@id': Type.Optional(
            Type.String({ description: "URL of the Client's JSON representation." }),
          ),
          client_id: Type.String({ description: 'OAuth 2.0 client identifier string.' }),
          client_name: Type.Optional(
            Type.String({
              description:
                'Human-readable string name of the client to be presented to the end-user during authorization.',
            }),
          ),
          client_secret: Type.Optional(
            Type.String({ description: 'OAuth 2.0 client secret string. ' }),
          ),
          client_uri: Type.Optional(
            Type.String({
              description: 'URL string of a web page providing information about the client.',
            }),
          ),
          contacts: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
            }),
          ),
          grant_types: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
            }),
          ),
          jwks: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
            }),
          ),
          jwks_uri: Type.Optional(
            Type.String({
              description:
                "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
            }),
          ),
          logo_email: Type.Optional(
            Type.String({
              description: 'An email address used to generate a gravatar.com logo_uri.',
            }),
          ),
          logo_uri: Type.Optional(
            Type.String({ description: 'URL string that references a logo for the client.' }),
          ),
          policy_uri: Type.Optional(
            Type.String({
              description:
                'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
            }),
          ),
          redirect_uris: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
            }),
          ),
          response_types: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
            }),
          ),
          scope: Type.Optional(
            Type.String({
              description:
                'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
            }),
          ),
          software_id: Type.Optional(
            Type.String({
              description:
                'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
            }),
          ),
          software_version: Type.Optional(
            Type.String({
              description:
                'A version identifier string for the client software identified by software_id.',
            }),
          ),
          token_endpoint_auth_method: Type.Optional(
            Type.String({
              description:
                'String indicator of the requested authentication method for the token endpoint.',
            }),
          ),
          tos_uri: Type.Optional(
            Type.String({
              description:
                'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
            }),
          ),
        },
        {
          examples: [
            {
              client_id: 'magic.toolbox',
              client_name: 'Magic Toolbox',
              client_secret: 'O68dVlLk',
              logo_email: 'magic.toolbox.OUUWE4A@mailinator.com',
              logo_uri:
                'https://www.gravatar.com/avatar/23a9c0277d8e4062b01f1097037f0d5b?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2F9b68RVeE.png',
              policy_uri: 'https://phantauth.net/client/magic.toolbox/policy',
              software_id: 'igG6Jgx7mfzPdjhBvHvqRQ',
              software_version: '3.8.0',
              tos_uri: 'https://phantauth.net/client/magic.toolbox/tos',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client/:client_id/token/:kind',
    tbValidator(
      'param',
      Type.Object({
        client_id: Type.String(),
        kind: Type.Union([
          Type.Literal("'registration'"),
          Type.Literal("'selfie'"),
          Type.Literal("'plain'"),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
