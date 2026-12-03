import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MetadataSchema, PresetsSchema, UnauthorizedErrorResponse } from '../components'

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

export const presetsHandler = new Hono()
  .get(
    '/presets',
    describeRoute({
      tags: ['Presets'],
      operationId: 'getPresets',
      summary: 'List Presets',
      description: 'List the presets.',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(PresetsSchema)),
                    meta: Type.Optional(MetadataSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          groupBy: Type.Optional(Type.Array(Type.String())),
          export: Type.Optional(
            Type.Union([
              Type.Literal('csv'),
              Type.Literal('csv_utf8'),
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('yaml'),
            ]),
          ),
          backlink: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          meta: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/presets',
    describeRoute({
      tags: ['Presets'],
      operationId: 'createPreset',
      summary: 'Create a Preset',
      description: 'Create a new preset.',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PresetsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection: Type.String({
            description: 'What collection this collection preset is used for.',
            examples: ['articles'],
          }),
          title: Type.Optional(
            Type.String({
              description:
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              examples: ['Highly rated articles'],
            }),
          ),
          role: Type.Optional(
            Type.String({
              description:
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
              examples: [null],
            }),
          ),
          search: Type.Optional(
            Type.String({
              description: 'What the user searched for in search/filter in the header bar.',
            }),
          ),
          filters: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(Type.String({ examples: ['aHKLAakdVghzD'] })),
                field: Type.Optional(Type.String({ examples: ['rating'] })),
                operator: Type.Optional(Type.String({ examples: ['gte'] })),
                value: Type.Optional(Type.Integer({ examples: [4.5] })),
              }),
            ),
          ),
          layout: Type.Optional(
            Type.String({ description: 'Name of the view type that is used.' }),
          ),
          layout_query: Type.Optional(
            Type.String({
              description:
                "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            }),
          ),
          layout_options: Type.Optional(
            Type.String({
              description:
                'Options of the views. The properties in here are controlled by the layout.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets',
    describeRoute({
      summary: 'Delete Multiple Presets',
      description: 'Delete multiple existing presets.',
      tags: ['Presets'],
      operationId: 'deletePresets',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/presets',
    describeRoute({
      summary: 'Update Multiple Presets',
      description: 'Update multiple presets at the same time.',
      tags: ['Presets'],
      operationId: 'updatePresets',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(PresetsSchema)) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          keys: Type.Optional(Type.Array(Type.String())),
          data: Type.Optional(
            Type.Object({
              collection: Type.String({
                description: 'What collection this collection preset is used for.',
                examples: ['articles'],
              }),
              title: Type.Optional(
                Type.String({
                  description:
                    'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                  examples: ['Highly rated articles'],
                }),
              ),
              role: Type.Optional(
                Type.String({
                  description:
                    'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                  examples: [null],
                }),
              ),
              search: Type.Optional(
                Type.String({
                  description: 'What the user searched for in search/filter in the header bar.',
                }),
              ),
              filters: Type.Optional(
                Type.Array(
                  Type.Object({
                    key: Type.Optional(Type.String({ examples: ['aHKLAakdVghzD'] })),
                    field: Type.Optional(Type.String({ examples: ['rating'] })),
                    operator: Type.Optional(Type.String({ examples: ['gte'] })),
                    value: Type.Optional(Type.Integer({ examples: [4.5] })),
                  }),
                ),
              ),
              layout: Type.Optional(
                Type.String({ description: 'Name of the view type that is used.' }),
              ),
              layout_query: Type.Optional(
                Type.String({
                  description:
                    "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
                }),
              ),
              layout_options: Type.Optional(
                Type.String({
                  description:
                    'Options of the views. The properties in here are controlled by the layout.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presets/:id',
    describeRoute({
      tags: ['Presets'],
      operationId: 'getPreset',
      summary: 'Retrieve a Preset',
      description: 'Retrieve a single preset by unique identifier.',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PresetsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:id',
    describeRoute({
      tags: ['Presets'],
      operationId: 'deletePreset',
      summary: 'Delete a Preset',
      description: 'Delete an existing preset.',
      security: [{ Auth: [] }],
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/presets/:id',
    describeRoute({
      tags: ['Presets'],
      operationId: 'updatePreset',
      summary: 'Update a Preset',
      description: 'Update an existing preset.',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PresetsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection: Type.String({
            description: 'What collection this collection preset is used for.',
            examples: ['articles'],
          }),
          title: Type.Optional(
            Type.String({
              description:
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              examples: ['Highly rated articles'],
            }),
          ),
          role: Type.Optional(
            Type.Integer({
              description:
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            }),
          ),
          search_query: Type.Optional(
            Type.String({
              description: 'What the user searched for in search/filter in the header bar.',
            }),
          ),
          filters: Type.Optional(
            Type.Array(
              Type.Object({
                field: Type.Optional(Type.String({ examples: ['rating'] })),
                operator: Type.Optional(Type.String({ examples: ['gte'] })),
                value: Type.Optional(Type.Integer({ examples: [4.5] })),
              }),
            ),
          ),
          view_type: Type.Optional(
            Type.String({
              description: 'Name of the view type that is used. Defaults to tabular.',
            }),
          ),
          view_query: Type.Optional(
            Type.String({
              description:
                "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            }),
          ),
          view_options: Type.Optional(
            Type.String({
              description:
                'Options of the views. The properties in here are controlled by the layout.',
            }),
          ),
          translation: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
