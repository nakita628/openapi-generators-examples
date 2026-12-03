import { Elysia, t } from 'elysia'
import {
  NestedDeviceSchema,
  NestedSecretRoleSchema,
  SecretSchema,
  SecretRoleSchema,
  WritableSecretSchema,
} from '../../components/schemas'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .model({
    NestedDevice: NestedDeviceSchema,
    NestedSecretRole: NestedSecretRoleSchema,
    Secret: SecretSchema,
    SecretRole: SecretRoleSchema,
    WritableSecret: WritableSecretSchema,
  })
  .get('/secrets/generate-rsa-key-pair', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['secrets'],
      summary:
        'This endpoint can be used to generate a new RSA key pair. The keys are returned in PEM format.',
      description:
        '{\n        "public_key": "<public key>",\n        "private_key": "<private key>"\n    }',
      operationId: 'secrets_generate-rsa-key-pair_list',
    },
  })
  .post('/secrets/get-session-key', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void() },
    detail: {
      tags: ['secrets'],
      description:
        'Retrieve a temporary session key to use for encrypting and decrypting secrets via the API. The user\'s private RSA\nkey is POSTed with the name `private_key`. An example:\n\n    curl -v -X POST -H "Authorization: Token <token>" -H "Accept: application/json; indent=4" \\\n    --data-urlencode "private_key@<filename>" https://netbox/api/secrets/get-session-key/\n\nThis request will yield a base64-encoded session key to be included in an `X-Session-Key` header in future requests:\n\n    {\n        "session_key": "+8t4SI6XikgVmB5+/urhozx9O5qCQANyOk1MNe6taRf="\n    }\n\nThis endpoint accepts one optional parameter: `preserve_key`. If True and a session key exists, the existing session\nkey will be returned instead of a new one.',
      operationId: 'secrets_get-session-key_create',
    },
  })
  .get('/secrets/secret-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecretsModel.secretsSecretRolesListQuery,
    response: { 200: SecretsModel.secretsSecretRolesListResponse200 },
    detail: {
      tags: ['secrets'],
      description: 'Call to super to allow for caching',
      operationId: 'secrets_secret-roles_list',
    },
  })
  .post('/secrets/secret-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretRole',
    response: { 201: 'SecretRole' },
    detail: { tags: ['secrets'], operationId: 'secrets_secret-roles_create' },
  })
  .get('/secrets/secret-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secretsSecretRolesReadParams,
    response: { 200: 'SecretRole' },
    detail: {
      tags: ['secrets'],
      description: 'Call to super to allow for caching',
      operationId: 'secrets_secret-roles_read',
    },
  })
  .put('/secrets/secret-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secretsSecretRolesUpdateParams,
    body: 'SecretRole',
    response: { 200: 'SecretRole' },
    detail: { tags: ['secrets'], operationId: 'secrets_secret-roles_update' },
  })
  .delete('/secrets/secret-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secretsSecretRolesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['secrets'], operationId: 'secrets_secret-roles_delete' },
  })
  .patch('/secrets/secret-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secretsSecretRolesPartialUpdateParams,
    body: 'SecretRole',
    response: { 200: 'SecretRole' },
    detail: { tags: ['secrets'], operationId: 'secrets_secret-roles_partial_update' },
  })
  .get('/secrets/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecretsModel.secrets_secrets_listQuery,
    response: { 200: SecretsModel.secrets_secrets_listResponse200 },
    detail: { tags: ['secrets'], operationId: 'secrets_secrets_list' },
  })
  .post('/secrets/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSecret',
    response: { 201: 'Secret' },
    detail: { tags: ['secrets'], operationId: 'secrets_secrets_create' },
  })
  .get('/secrets/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secrets_secrets_readParams,
    response: { 200: 'Secret' },
    detail: { tags: ['secrets'], operationId: 'secrets_secrets_read' },
  })
  .put('/secrets/secrets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secrets_secrets_updateParams,
    body: 'WritableSecret',
    response: { 200: 'Secret' },
    detail: { tags: ['secrets'], operationId: 'secrets_secrets_update' },
  })
  .delete('/secrets/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secrets_secrets_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['secrets'], operationId: 'secrets_secrets_delete' },
  })
  .patch('/secrets/secrets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.secrets_secrets_partial_updateParams,
    body: 'WritableSecret',
    response: { 200: 'Secret' },
    detail: { tags: ['secrets'], operationId: 'secrets_secrets_partial_update' },
  })
