import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectionSchema,
  ConnectorSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../components'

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

export const banksHandler = new Hono()
  .get(
    '/banks',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    banks: Type.Array(ConnectorSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'banks',
        },
      },
      summary: 'Get list of connectors',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/banks/categories',
    describeRoute({
      description: 'It requires the name of the category to be created<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectorCategorySchema)) },
          },
          description: 'Successful POST on ConnectorCategory resource',
        },
      },
      summary: 'Create bank categories',
      tags: ['Banks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'name of the category to be created' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/banks/categories/:id_category',
    describeRoute({
      description: 'Edit the name for the supplied category.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectorCategorySchema)) },
          },
          description: 'Successful POST on ConnectorCategory resource',
        },
      },
      summary: 'Edit a bank categories',
      tags: ['Banks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_category: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'new name for the supplied category' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/banks/categories/:id_category',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectorCategorySchema)) },
          },
          description: 'Successful DELETE on ConnectorCategory resource',
        },
      },
      summary: 'Delete the supplied category',
      tags: ['Banks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_category: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_bank',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectorSchema)) },
          },
          description: 'Successful GET on Connector resource',
        },
      },
      summary: 'Get a connector',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_bank: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/connections',
    describeRoute({
      description:
        "By default, it selects a set of 3 connections with the 'diversity' method<br><br>",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    connections: Type.Array(ConnectionSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'connections',
        },
      },
      summary:
        'Get a subset of id_connection for a given bank. Different selection methode are possible',
      tags: ['Banks', 'Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(Type.String()),
          n: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          occurences: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          source: Type.Optional(Type.String()),
          minutes_without_sync: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          expand: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/logos',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    connectorlogos: Type.Array(ConnectorLogoSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/logos/main',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    connectorlogos: Type.Array(ConnectorLogoSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/logos/thumbnail',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    connectorlogos: Type.Array(ConnectorLogoSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sources: Type.Array(ConnectorSourceSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'sources',
        },
      },
      summary: 'Get list of connector sources',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/sources/:id_connector_source/fields',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    source_fields: Type.Array(ConnectorSourceFieldSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'source_fields',
        },
      },
      summary: 'Get fields specific to a domain and a source',
      tags: ['Connections', 'Banks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id_connector_source: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/sources/:id_source',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectorSourceSchema)) },
          },
          description: 'Successful GET on ConnectorSource resource',
        },
      },
      summary: 'Get the connector source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_connector: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id_source: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
