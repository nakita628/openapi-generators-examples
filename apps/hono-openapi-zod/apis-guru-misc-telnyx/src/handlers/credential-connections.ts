import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        'filter[outbound.outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateCredentialConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
