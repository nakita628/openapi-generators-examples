import { Elysia } from 'elysia'
import {
  JWKSSchema,
  JWKSEcdsaPrivateKeySchema,
  JWKSEcdsaPublicKeySchema,
  JWKSEd25519PrivateKeySchema,
  JWKSEd25519PublicKeySchema,
  JWKSRsaPrivateKeySchema,
  JWKSRsaPublicKeySchema,
  JWKSSymmetricKeySchema,
} from '../../components/schemas'
import { JwksModel } from './model'

export const jwks = new Elysia()
  .model({
    JWKS: JWKSSchema,
    JWKSEcdsaPrivateKey: JWKSEcdsaPrivateKeySchema,
    JWKSEcdsaPublicKey: JWKSEcdsaPublicKeySchema,
    JWKSEd25519PrivateKey: JWKSEd25519PrivateKeySchema,
    JWKSEd25519PublicKey: JWKSEd25519PublicKeySchema,
    JWKSRsaPrivateKey: JWKSRsaPrivateKeySchema,
    JWKSRsaPublicKey: JWKSRsaPublicKeySchema,
    JWKSSymmetricKey: JWKSSymmetricKeySchema,
  })
  .get('/jwks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JWKS' },
    detail: {
      tags: ['JWKS'],
      summary: 'Retrieve the JSON Web Key Set of the instance',
      description: 'Retrieve the JSON Web Key Set of the instance',
      operationId: 'GetJWKS',
    },
  })
