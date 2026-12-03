import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EdgeConfigItemSchema, EdgeConfigTokenSchema } from '../components'

export const edgeConfigHandler = new Hono()
  .get(
    '/edge-config',
    describeRoute({
      description: 'Returns all Edge Configs.',
      operationId: 'getEdgeConfigs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'createdAt?': 'number | null',
                  'creator?': 'string',
                  'domain?': 'string',
                  'id?': 'string',
                  itemCount: 'number',
                  'name?': 'string',
                  'recordType?':
                    "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                  sizeInBytes: 'number',
                  'ttl?': 'number',
                  'type?': "'record' | 'record-sys'",
                  'value?': 'string',
                }).describe('List of all edge configs.'),
              ),
            },
          },
          description: 'List of all edge configs.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get Edge Configs',
      tags: ['edge-config'],
    }),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config',
    describeRoute({
      description: 'Creates an Edge Config.',
      operationId: 'createEdgeConfig',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'blocking?': 'boolean',
                  'completedAt?': 'number',
                  'conclusion?':
                    "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
                  'createdAt?': 'number',
                  'deploymentId?': 'string',
                  'detailsUrl?': 'string',
                  'externalId?': 'string',
                  'id?': 'string',
                  'integrationId?': 'string',
                  itemCount: 'number',
                  'name?': 'string',
                  'output?': type({
                    'metrics?': type({
                      CLS: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      FCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      LCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      TBT: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      'virtualExperienceScore?': type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                    }),
                  }),
                  'path?': 'string',
                  'rerequestable?': 'boolean',
                  sizeInBytes: 'number',
                  'startedAt?': 'number',
                  'status?': "'registered' | 'running' | 'completed'",
                  'updatedAt?': 'number',
                }).describe('An Edge Config'),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create an Edge Config',
      tags: ['edge-config'],
    }),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'items?': type({
          '[string]': type(
            type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
          ).or(
            type(
              type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
            ).array(),
          ),
        }).narrow((data) => Object.keys(data).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId',
    describeRoute({
      description: 'Returns an Edge Config.',
      operationId: 'getEdgeConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'createdAt?': 'number | null',
                  'creator?': 'string',
                  'domain?': 'string',
                  'id?': 'string',
                  itemCount: 'number',
                  'name?': 'string',
                  'recordType?':
                    "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                  sizeInBytes: 'number',
                  'ttl?': 'number',
                  'type?': "'record' | 'record-sys'",
                  'value?': 'string',
                }).describe('The EdgeConfig.'),
              ),
            },
          },
          description: 'The EdgeConfig.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get an Edge Config',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge-config/:edgeConfigId',
    describeRoute({
      description: 'Updates an Edge Config.',
      operationId: 'updateEdgeConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'blocking?': 'boolean',
                  'completedAt?': 'number',
                  'conclusion?':
                    "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
                  'createdAt?': 'number',
                  'deploymentId?': 'string',
                  'detailsUrl?': 'string',
                  'externalId?': 'string',
                  'id?': 'string',
                  'integrationId?': 'string',
                  itemCount: 'number',
                  'name?': 'string',
                  'output?': type({
                    'metrics?': type({
                      CLS: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      FCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      LCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      TBT: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      'virtualExperienceScore?': type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                    }),
                  }),
                  'path?': 'string',
                  'rerequestable?': 'boolean',
                  sizeInBytes: 'number',
                  'startedAt?': 'number',
                  'status?': "'registered' | 'running' | 'completed'",
                  'updatedAt?': 'number',
                }).describe('An Edge Config'),
              ),
            },
          },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update an Edge Config',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId',
    describeRoute({
      description: 'Delete an Edge Config by id.',
      operationId: 'deleteEdgeConfig',
      responses: {
        '204': { description: '' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete an Edge Config',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    describeRoute({
      description: 'Returns a specific Edge Config Item.',
      operationId: 'getEdgeConfigItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EdgeConfigItemSchema) } },
          description: 'The EdgeConfig.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get an Edge Config item',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string', edgeConfigItemKey: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    describeRoute({
      description: 'Returns all items of an Edge Config.',
      operationId: 'getEdgeConfigItems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EdgeConfigItemSchema) } },
          description: 'The EdgeConfig.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get Edge Config items',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    describeRoute({
      description: 'Update multiple Edge Config Items in batch.',
      operationId: 'patchtEdgeConfigItems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ status: 'string' })) } },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update Edge Config items in batch',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        items: type(
          type(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'create' | 'update' | 'upsert'",
              value: type(
                type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
              ).or(
                type(
                  type(type(type(type('string').or('number')).or('boolean')).or('null')).or(
                    type({}),
                  ),
                ).array(),
              ),
            }),
          ).or(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'delete'",
            }),
          ),
        ).array(),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config/:edgeConfigId/token',
    describeRoute({
      description: 'Adds a token to an existing Edge Config.',
      operationId: 'createEdgeConfigToken',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({ id: 'string', token: 'string' })) },
          },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create an Edge Config token',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        label: type('string').narrow(
          (data, ctx) => [...data].length <= 52 || ctx.mustBe('at most 52 characters'),
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/token/:token',
    describeRoute({
      description: 'Return meta data about an Edge Config token.',
      operationId: 'getEdgeConfigToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EdgeConfigTokenSchema) } },
          description: 'The EdgeConfig.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get Edge Config token meta data',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string', token: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    describeRoute({
      description: 'Returns all tokens of an Edge Config.',
      operationId: 'getEdgeConfigTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EdgeConfigTokenSchema) } },
          description: 'The EdgeConfig.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get all tokens of an Edge Config',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId/tokens',
    describeRoute({
      description: 'Deletes one or more tokens of an existing Edge Config.',
      operationId: 'deleteEdgeConfigTokens',
      responses: {
        '204': { description: '' },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete one or more Edge Config tokens',
      tags: ['edge-config'],
    }),
    validator('param', type({ edgeConfigId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    validator('json', type({ tokens: 'string[]', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
