import { Elysia, t } from 'elysia'
import {
  AlgorithmSchema,
  JSONWebKeySchema,
  JWKSResponseSchema,
  KeyTypeSchema,
  OpenIdConfigurationSchema,
} from '../../components/schemas'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .model({
    Algorithm: AlgorithmSchema,
    JSONWebKey: JSONWebKeySchema,
    JWKSResponse: JWKSResponseSchema,
    KeyType: KeyTypeSchema,
    OpenIdConfiguration: OpenIdConfigurationSchema,
  })
  .get('/.well-known/jwks.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JWKSResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns public keys used by FusionAuth to cryptographically verify JWTs using the JSON Web Key format.',
      operationId: 'retrieveJsonWebKeySetWithId',
    },
  })
  .get('/.well-known/openid-configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenIdConfiguration', default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the well known OpenID Configuration JSON document',
      operationId: 'retrieveOpenIdConfigurationWithId',
    },
  })
