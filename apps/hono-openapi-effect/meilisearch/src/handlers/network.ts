import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NetworkSchema, ResponseErrorSchema } from '../components'

export const networkHandler = new Hono()
  .get(
    '/network',
    describeRoute({
      tags: ['Network'],
      summary: 'Get network topology',
      description: 'Get a list of all Meilisearch instances currently known to this instance.',
      operationId: 'get_network',
      responses: {
        '200': {
          description: 'Known nodes are returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkSchema)),
              example: {
                self: 'ms-0',
                remotes: {
                  'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
                  'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
                  'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
                },
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['network.get', 'network.*', '*'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network',
    describeRoute({
      tags: ['Network'],
      summary: 'Configure Network',
      description: 'Add or remove nodes from network.',
      operationId: 'patch_network',
      responses: {
        '200': {
          description: 'New network state is returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkSchema)),
              example: {
                self: 'ms-0',
                remotes: {
                  'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
                  'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
                  'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
                },
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['network.update', 'network.*', '*'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(NetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
