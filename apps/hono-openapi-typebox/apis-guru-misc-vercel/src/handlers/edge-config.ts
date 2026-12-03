import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EdgeConfigItemSchema, EdgeConfigTokenSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      creator: Type.Optional(Type.String()),
                      domain: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      itemCount: Type.Number(),
                      name: Type.Optional(Type.String()),
                      recordType: Type.Optional(
                        Type.Union([
                          Type.Literal('A'),
                          Type.Literal('AAAA'),
                          Type.Literal('ALIAS'),
                          Type.Literal('CAA'),
                          Type.Literal('CNAME'),
                          Type.Literal('MX'),
                          Type.Literal('SRV'),
                          Type.Literal('TXT'),
                          Type.Literal('NS'),
                        ]),
                      ),
                      sizeInBytes: Type.Number(),
                      ttl: Type.Optional(Type.Number()),
                      type: Type.Optional(
                        Type.Union([Type.Literal('record'), Type.Literal('record-sys')]),
                      ),
                      value: Type.Optional(Type.String()),
                    },
                    { description: 'List of all edge configs.' },
                  ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      blocking: Type.Optional(Type.Boolean()),
                      completedAt: Type.Optional(Type.Number()),
                      conclusion: Type.Optional(
                        Type.Union([
                          Type.Literal('canceled'),
                          Type.Literal('failed'),
                          Type.Literal('neutral'),
                          Type.Literal('succeeded'),
                          Type.Literal('skipped'),
                          Type.Literal('stale'),
                        ]),
                      ),
                      createdAt: Type.Optional(Type.Number()),
                      deploymentId: Type.Optional(Type.String()),
                      detailsUrl: Type.Optional(Type.String()),
                      externalId: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      integrationId: Type.Optional(Type.String()),
                      itemCount: Type.Number(),
                      name: Type.Optional(Type.String()),
                      output: Type.Optional(
                        Type.Object({
                          metrics: Type.Optional(
                            Type.Object({
                              CLS: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              FCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              LCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              TBT: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              virtualExperienceScore: Type.Optional(
                                Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      path: Type.Optional(Type.String()),
                      rerequestable: Type.Optional(Type.Boolean()),
                      sizeInBytes: Type.Number(),
                      startedAt: Type.Optional(Type.Number()),
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('registered'),
                          Type.Literal('running'),
                          Type.Literal('completed'),
                        ]),
                      ),
                      updatedAt: Type.Optional(Type.Number()),
                    },
                    { description: 'An Edge Config' },
                  ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          items: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([
                Type.Union([
                  Type.String(),
                  Type.Number(),
                  Type.Boolean(),
                  Type.Null(),
                  Type.Object({}),
                ]),
                Type.Array(
                  Type.Union([
                    Type.String(),
                    Type.Number(),
                    Type.Boolean(),
                    Type.Null(),
                    Type.Object({}),
                  ]),
                ),
              ]),
              { propertyNames: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }) },
            ),
          ),
          slug: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 32 }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      creator: Type.Optional(Type.String()),
                      domain: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      itemCount: Type.Number(),
                      name: Type.Optional(Type.String()),
                      recordType: Type.Optional(
                        Type.Union([
                          Type.Literal('A'),
                          Type.Literal('AAAA'),
                          Type.Literal('ALIAS'),
                          Type.Literal('CAA'),
                          Type.Literal('CNAME'),
                          Type.Literal('MX'),
                          Type.Literal('SRV'),
                          Type.Literal('TXT'),
                          Type.Literal('NS'),
                        ]),
                      ),
                      sizeInBytes: Type.Number(),
                      ttl: Type.Optional(Type.Number()),
                      type: Type.Optional(
                        Type.Union([Type.Literal('record'), Type.Literal('record-sys')]),
                      ),
                      value: Type.Optional(Type.String()),
                    },
                    { description: 'The EdgeConfig.' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      blocking: Type.Optional(Type.Boolean()),
                      completedAt: Type.Optional(Type.Number()),
                      conclusion: Type.Optional(
                        Type.Union([
                          Type.Literal('canceled'),
                          Type.Literal('failed'),
                          Type.Literal('neutral'),
                          Type.Literal('succeeded'),
                          Type.Literal('skipped'),
                          Type.Literal('stale'),
                        ]),
                      ),
                      createdAt: Type.Optional(Type.Number()),
                      deploymentId: Type.Optional(Type.String()),
                      detailsUrl: Type.Optional(Type.String()),
                      externalId: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      integrationId: Type.Optional(Type.String()),
                      itemCount: Type.Number(),
                      name: Type.Optional(Type.String()),
                      output: Type.Optional(
                        Type.Object({
                          metrics: Type.Optional(
                            Type.Object({
                              CLS: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              FCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              LCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              TBT: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              virtualExperienceScore: Type.Optional(
                                Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      path: Type.Optional(Type.String()),
                      rerequestable: Type.Optional(Type.Boolean()),
                      sizeInBytes: Type.Number(),
                      startedAt: Type.Optional(Type.Number()),
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('registered'),
                          Type.Literal('running'),
                          Type.Literal('completed'),
                        ]),
                      ),
                      updatedAt: Type.Optional(Type.Number()),
                    },
                    { description: 'An Edge Config' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ slug: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 32 }) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    describeRoute({
      description: 'Returns a specific Edge Config Item.',
      operationId: 'getEdgeConfigItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EdgeConfigItemSchema)) },
          },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ edgeConfigId: Type.String(), edgeConfigItemKey: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    describeRoute({
      description: 'Returns all items of an Edge Config.',
      operationId: 'getEdgeConfigItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EdgeConfigItemSchema)) },
          },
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
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    describeRoute({
      description: 'Update multiple Edge Config Items in batch.',
      operationId: 'patchtEdgeConfigItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ status: Type.String() }))),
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
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update Edge Config items in batch',
      tags: ['edge-config'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            items: Type.Array(
              Type.Union([
                Type.Object({
                  key: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }),
                  operation: Type.Union([
                    Type.Literal('create'),
                    Type.Literal('update'),
                    Type.Literal('upsert'),
                  ]),
                  value: Type.Union([
                    Type.Union([
                      Type.String(),
                      Type.Number(),
                      Type.Boolean(),
                      Type.Null(),
                      Type.Object({}),
                    ]),
                    Type.Array(
                      Type.Union([
                        Type.String(),
                        Type.Number(),
                        Type.Boolean(),
                        Type.Null(),
                        Type.Object({}),
                      ]),
                    ),
                  ]),
                }),
                Type.Object({
                  key: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }),
                  operation: Type.Literal('delete'),
                }),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ id: Type.String(), token: Type.String() })),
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
      summary: 'Create an Edge Config token',
      tags: ['edge-config'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ label: Type.String({ maxLength: 52 }) }, { additionalProperties: false }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EdgeConfigTokenSchema)) },
          },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String(), token: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    describeRoute({
      description: 'Returns all tokens of an Edge Config.',
      operationId: 'getEdgeConfigTokens',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EdgeConfigTokenSchema)) },
          },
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
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ edgeConfigId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ tokens: Type.Array(Type.String()) }, { additionalProperties: false }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
