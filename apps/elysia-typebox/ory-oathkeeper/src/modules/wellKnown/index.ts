import { Elysia } from 'elysia'
import { GenericErrorSchema, JsonWebKeySchema, JsonWebKeySetSchema } from '../../components/schemas'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .model({
    GenericError: GenericErrorSchema,
    JsonWebKey: JsonWebKeySchema,
    JsonWebKeySet: JsonWebKeySetSchema,
  })
  .get('/.well-known/jwks.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JsonWebKeySet', 500: 'GenericError' },
    detail: {
      tags: ['api'],
      summary: 'Lists Cryptographic Keys',
      description:
        'This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.',
      operationId: 'getWellKnownJSONWebKeys',
    },
  })
