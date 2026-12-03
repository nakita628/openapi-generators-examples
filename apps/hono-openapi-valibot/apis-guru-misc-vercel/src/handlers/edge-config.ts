import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.pipe(
                  v.object({
                    createdAt: v.optional(v.nullable(v.number())),
                    creator: v.optional(v.string()),
                    domain: v.optional(v.string()),
                    id: v.optional(v.string()),
                    itemCount: v.number(),
                    name: v.optional(v.string()),
                    recordType: v.optional(
                      v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
                    ),
                    sizeInBytes: v.number(),
                    ttl: v.optional(v.number()),
                    type: v.optional(v.picklist(['record', 'record-sys'])),
                    value: v.optional(v.string()),
                  }),
                  v.description('List of all edge configs.'),
                ),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.pipe(
                  v.object({
                    blocking: v.optional(v.boolean()),
                    completedAt: v.optional(v.number()),
                    conclusion: v.optional(
                      v.picklist([
                        'canceled',
                        'failed',
                        'neutral',
                        'succeeded',
                        'skipped',
                        'stale',
                      ]),
                    ),
                    createdAt: v.optional(v.number()),
                    deploymentId: v.optional(v.string()),
                    detailsUrl: v.optional(v.string()),
                    externalId: v.optional(v.string()),
                    id: v.optional(v.string()),
                    integrationId: v.optional(v.string()),
                    itemCount: v.number(),
                    name: v.optional(v.string()),
                    output: v.optional(
                      v.partial(
                        v.object({
                          metrics: v.object({
                            CLS: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            FCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            LCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            TBT: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            virtualExperienceScore: v.optional(
                              v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                            ),
                          }),
                        }),
                      ),
                    ),
                    path: v.optional(v.string()),
                    rerequestable: v.optional(v.boolean()),
                    sizeInBytes: v.number(),
                    startedAt: v.optional(v.number()),
                    status: v.optional(v.picklist(['registered', 'running', 'completed'])),
                    updatedAt: v.optional(v.number()),
                  }),
                  v.description('An Edge Config'),
                ),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.object({
        items: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[\\\\w-]+$').test(key)),
            ),
          ),
        ),
        slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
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
                v.pipe(
                  v.object({
                    createdAt: v.optional(v.nullable(v.number())),
                    creator: v.optional(v.string()),
                    domain: v.optional(v.string()),
                    id: v.optional(v.string()),
                    itemCount: v.number(),
                    name: v.optional(v.string()),
                    recordType: v.optional(
                      v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
                    ),
                    sizeInBytes: v.number(),
                    ttl: v.optional(v.number()),
                    type: v.optional(v.picklist(['record', 'record-sys'])),
                    value: v.optional(v.string()),
                  }),
                  v.description('The EdgeConfig.'),
                ),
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.pipe(
                  v.object({
                    blocking: v.optional(v.boolean()),
                    completedAt: v.optional(v.number()),
                    conclusion: v.optional(
                      v.picklist([
                        'canceled',
                        'failed',
                        'neutral',
                        'succeeded',
                        'skipped',
                        'stale',
                      ]),
                    ),
                    createdAt: v.optional(v.number()),
                    deploymentId: v.optional(v.string()),
                    detailsUrl: v.optional(v.string()),
                    externalId: v.optional(v.string()),
                    id: v.optional(v.string()),
                    integrationId: v.optional(v.string()),
                    itemCount: v.number(),
                    name: v.optional(v.string()),
                    output: v.optional(
                      v.partial(
                        v.object({
                          metrics: v.object({
                            CLS: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            FCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            LCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            TBT: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            virtualExperienceScore: v.optional(
                              v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                            ),
                          }),
                        }),
                      ),
                    ),
                    path: v.optional(v.string()),
                    rerequestable: v.optional(v.boolean()),
                    sizeInBytes: v.number(),
                    startedAt: v.optional(v.number()),
                    status: v.optional(v.picklist(['registered', 'running', 'completed'])),
                    updatedAt: v.optional(v.number()),
                  }),
                  v.description('An Edge Config'),
                ),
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.object({ slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)) }),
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ edgeConfigId: v.string(), edgeConfigItemKey: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    describeRoute({
      description: 'Update multiple Edge Config Items in batch.',
      operationId: 'patchtEdgeConfigItems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({ status: v.string() })) } },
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        items: v.array(
          v.union([
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.union([v.literal('create'), v.literal('update'), v.literal('upsert')]),
              value: v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            }),
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.literal('delete'),
            }),
          ]),
        ),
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
            'application/json': {
              schema: resolver(v.object({ id: v.string(), token: v.string() })),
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
      summary: 'Create an Edge Config token',
      tags: ['edge-config'],
    }),
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator('json', v.strictObject({ label: v.pipe(v.string(), v.maxCodePoints(52)) })),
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
    validator('param', v.object({ edgeConfigId: v.string(), token: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ edgeConfigId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator('json', v.strictObject({ tokens: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
