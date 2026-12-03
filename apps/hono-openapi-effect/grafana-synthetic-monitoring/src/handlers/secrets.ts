import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SecretSchema,
  SucessfulOperationResponse,
  SecretWithMetadataResponse,
  SecretsWithMetadataResponse,
  DecryptedSecretResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      tags: ['secrets'],
      summary: 'Retrieve all secrets',
      description: 'Returns a list of secrets',
      operationId: 'listSecrets',
      responses: {
        '200': SecretsWithMetadataResponse,
        '401': UnauthorizedErrorResponse,
        '403': { description: 'Not allowed' },
      },
      security: [{ secret_auth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    describeRoute({
      tags: ['secrets'],
      summary: 'Add a new secret',
      description: 'Add a new secret',
      operationId: 'addSecret',
      responses: {
        '201': SecretWithMetadataResponse,
        '400': { description: 'Invalid input' },
        '401': UnauthorizedErrorResponse,
        '403': { description: 'Not allowed' },
        '422': { description: 'Validation exception' },
      },
      security: [{ secret_auth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(SecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/find_by_labels',
    describeRoute({
      tags: ['secrets'],
      summary: 'Finds secrets by labels',
      description: 'Multiple labels can be provided with comma separated strings.',
      operationId: 'findSecretsByLabels',
      responses: {
        '200': SecretsWithMetadataResponse,
        '400': { description: 'Invalid tag value' },
        '401': UnauthorizedErrorResponse,
        '403': { description: 'Not allowed' },
      },
      security: [{ secret_auth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:id',
    describeRoute({
      tags: ['secrets'],
      summary: 'Find secret by ID',
      description: 'Returns a single secret',
      operationId: 'getSecretById',
      responses: {
        '200': SecretWithMetadataResponse,
        '400': { description: 'Invalid ID supplied' },
        '401': UnauthorizedErrorResponse,
        '403': { description: 'Not allowed' },
        '404': { description: 'Secret not found' },
      },
      security: [{ secret_auth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/:id',
    describeRoute({
      tags: ['secrets'],
      summary: 'Update an existing secret',
      description: 'Update an existing secret by Id',
      operationId: 'updateSecret',
      responses: {
        '202': SecretWithMetadataResponse,
        '400': { description: 'Invalid ID supplied' },
        '401': UnauthorizedErrorResponse,
        '403': { description: 'Not allowed' },
        '404': { description: 'Secret not found' },
        '422': { description: 'Validation exception' },
      },
      security: [{ secret_auth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:id',
    describeRoute({
      tags: ['secrets'],
      summary: 'Deletes a secret',
      description: 'delete a secret',
      operationId: 'deleteSecret',
      responses: {
        '200': SucessfulOperationResponse,
        '400': { description: 'Invalid secret value' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Not allowed' },
      },
      security: [{ secret_auth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:id/decrypt',
    describeRoute({
      tags: ['secrets'],
      summary: 'Decrypt the specified secret',
      description: 'Returns the secret with the plaintext value set',
      operationId: 'decryptSecretById',
      responses: {
        '200': DecryptedSecretResponse,
        '400': { description: 'Invalid ID supplied' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Secret not found' },
      },
      security: [{ secret_auth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
