import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateCredentialConnectionRequestSchema,
  UpdateCredentialConnectionRequestSchema,
  CredentialConnectionResponseResponse,
  ListCredentialConnectionsResponseResponse,
} from '../components'

export const credentialConnectionsHandler = new Hono()
  .get(
    '/credential_connections',
    describeRoute({
      description: 'Returns a list of your credential connections.',
      operationId: 'listCredentialConnections',
      responses: {
        '200': ListCredentialConnectionsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List credential connections',
      tags: ['Credential Connections'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        'filter[outbound.outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credential_connections',
    describeRoute({
      description: 'Creates a credential connection.',
      operationId: 'createCredentialConnection',
      responses: {
        '201': CredentialConnectionResponseResponse,
        '422': { description: 'Bad request' },
      },
      summary: 'Create a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('json', CreateCredentialConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credential_connections/:id',
    describeRoute({
      description: 'Retrieves the details of an existing credential connection.',
      operationId: 'retrieveCredentialConnection',
      responses: {
        '200': CredentialConnectionResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'Retrieve a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credential_connections/:id',
    describeRoute({
      description: 'Deletes an existing credential connection.',
      operationId: 'deleteCredentialConnection',
      responses: {
        '200': CredentialConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credential_connections/:id',
    describeRoute({
      description: 'Updates settings of an existing credential connection.',
      operationId: 'updateCredentialConnection',
      responses: {
        '200': CredentialConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateCredentialConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
