import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    createdAt: z.number().nullable().exactOptional(),
                    creator: z.string().exactOptional(),
                    domain: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    itemCount: z.number(),
                    name: z.string().exactOptional(),
                    recordType: z
                      .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
                      .exactOptional(),
                    sizeInBytes: z.number(),
                    ttl: z.number().exactOptional(),
                    type: z.enum(['record', 'record-sys']).exactOptional(),
                    value: z.string().exactOptional(),
                  })
                  .meta({ description: 'List of all edge configs.' }),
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
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z
                  .object({
                    blocking: z.boolean().exactOptional(),
                    completedAt: z.number().exactOptional(),
                    conclusion: z
                      .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
                      .exactOptional(),
                    createdAt: z.number().exactOptional(),
                    deploymentId: z.string().exactOptional(),
                    detailsUrl: z.string().exactOptional(),
                    externalId: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    integrationId: z.string().exactOptional(),
                    itemCount: z.number(),
                    name: z.string().exactOptional(),
                    output: z
                      .object({
                        metrics: z
                          .object({
                            CLS: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            FCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            LCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            TBT: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            virtualExperienceScore: z
                              .object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    path: z.string().exactOptional(),
                    rerequestable: z.boolean().exactOptional(),
                    sizeInBytes: z.number(),
                    startedAt: z.number().exactOptional(),
                    status: z.enum(['registered', 'running', 'completed']).exactOptional(),
                    updatedAt: z.number().exactOptional(),
                  })
                  .meta({ description: 'An Edge Config' }),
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
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        items: z
          .record(
            z.string(),
            z.xor([
              z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
              z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
            ]),
          )
          .refine((val) => Object.keys(val).every((key) => new RegExp('^[\\\\w-]+$').test(key)))
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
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
                z
                  .object({
                    createdAt: z.number().nullable().exactOptional(),
                    creator: z.string().exactOptional(),
                    domain: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    itemCount: z.number(),
                    name: z.string().exactOptional(),
                    recordType: z
                      .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
                      .exactOptional(),
                    sizeInBytes: z.number(),
                    ttl: z.number().exactOptional(),
                    type: z.enum(['record', 'record-sys']).exactOptional(),
                    value: z.string().exactOptional(),
                  })
                  .meta({ description: 'The EdgeConfig.' }),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z
                  .object({
                    blocking: z.boolean().exactOptional(),
                    completedAt: z.number().exactOptional(),
                    conclusion: z
                      .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
                      .exactOptional(),
                    createdAt: z.number().exactOptional(),
                    deploymentId: z.string().exactOptional(),
                    detailsUrl: z.string().exactOptional(),
                    externalId: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    integrationId: z.string().exactOptional(),
                    itemCount: z.number(),
                    name: z.string().exactOptional(),
                    output: z
                      .object({
                        metrics: z
                          .object({
                            CLS: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            FCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            LCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            TBT: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            virtualExperienceScore: z
                              .object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    path: z.string().exactOptional(),
                    rerequestable: z.boolean().exactOptional(),
                    sizeInBytes: z.number(),
                    startedAt: z.number().exactOptional(),
                    status: z.enum(['registered', 'running', 'completed']).exactOptional(),
                    updatedAt: z.number().exactOptional(),
                  })
                  .meta({ description: 'An Edge Config' }),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
    validator('param', z.object({ edgeConfigId: z.string(), edgeConfigItemKey: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    describeRoute({
      description: 'Update multiple Edge Config Items in batch.',
      operationId: 'patchtEdgeConfigItems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({ status: z.string() })) } },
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        items: z.array(
          z.xor([
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.xor([z.literal('create'), z.literal('update'), z.literal('upsert')]),
              value: z.xor([
                z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
                z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
              ]),
            }),
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.literal('delete'),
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
              schema: resolver(z.object({ id: z.string(), token: z.string() })),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator('json', z.strictObject({ label: z.string().max(52) })),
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
    validator('param', z.object({ edgeConfigId: z.string(), token: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
    validator('param', z.object({ edgeConfigId: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator('json', z.strictObject({ tokens: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
