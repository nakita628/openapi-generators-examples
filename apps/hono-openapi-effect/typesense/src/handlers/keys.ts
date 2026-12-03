import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiResponseSchema,
  ApiKeySchemaSchema,
  ApiKeySchema,
  ApiKeyDeleteResponseSchema,
  ApiKeysResponseSchema,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      tags: ['keys'],
      summary: 'Retrieve (metadata about) all keys.',
      operationId: 'getKeys',
      responses: {
        '200': {
          description: 'List of all keys',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiKeysResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    describeRoute({
      tags: ['keys'],
      summary: 'Create an API Key',
      description:
        'Create an API Key with fine-grain access control. You can restrict access on both a per-collection and per-action level. The generated key is returned only during creation. You want to store this key carefully in a secure place.',
      operationId: 'createKey',
      responses: {
        '201': {
          description: 'Created API key',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiKeySchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '409': {
          description: 'API key generation conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiKeySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:keyId',
    describeRoute({
      tags: ['keys'],
      summary: 'Retrieve (metadata about) a key',
      description:
        'Retrieve (metadata about) a key. Only the key prefix is returned when you retrieve a key. Due to security reasons, only the create endpoint returns the full API key.',
      operationId: 'getKey',
      responses: {
        '200': {
          description: 'The key referenced by the ID',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiKeySchema)) },
          },
        },
        '404': {
          description: 'The key was not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:keyId',
    describeRoute({
      tags: ['keys'],
      summary: 'Delete an API key given its ID.',
      operationId: 'deleteKey',
      responses: {
        '200': {
          description: 'The key referenced by the ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiKeyDeleteResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '404': {
          description: 'Key not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
