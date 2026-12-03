import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MetadataSchema, PresetsSchema, UnauthorizedErrorResponse } from '../components'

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
                v.partial(v.object({ data: v.array(PresetsSchema), meta: MetadataSchema })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: PresetsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        collection: v.pipe(
          v.string(),
          v.description('What collection this collection preset is used for.'),
          v.metadata({ examples: ['articles'] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            ),
            v.metadata({ examples: ['Highly rated articles'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.description('What the user searched for in search/filter in the header bar.'),
          ),
        ),
        filters: v.optional(
          v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['aHKLAakdVghzD'] })),
                field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
              }),
            ),
          ),
        ),
        layout: v.optional(
          v.pipe(v.string(), v.description('Name of the view type that is used.')),
        ),
        layout_query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            ),
          ),
        ),
        layout_options: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Options of the views. The properties in here are controlled by the layout.',
            ),
          ),
        ),
      }),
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
              schema: resolver(v.partial(v.object({ data: v.array(PresetsSchema) }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          keys: v.array(v.string()),
          data: v.object({
            collection: v.pipe(
              v.string(),
              v.description('What collection this collection preset is used for.'),
              v.metadata({ examples: ['articles'] }),
            ),
            title: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                ),
                v.metadata({ examples: ['Highly rated articles'] }),
              ),
            ),
            role: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            search: v.optional(
              v.pipe(
                v.string(),
                v.description('What the user searched for in search/filter in the header bar.'),
              ),
            ),
            filters: v.optional(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['aHKLAakdVghzD'] })),
                    field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                    operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                    value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
                  }),
                ),
              ),
            ),
            layout: v.optional(
              v.pipe(v.string(), v.description('Name of the view type that is used.')),
            ),
            layout_query: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
                ),
              ),
            ),
            layout_options: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Options of the views. The properties in here are controlled by the layout.',
                ),
              ),
            ),
          }),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: PresetsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: PresetsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        collection: v.pipe(
          v.string(),
          v.description('What collection this collection preset is used for.'),
          v.metadata({ examples: ['articles'] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            ),
            v.metadata({ examples: ['Highly rated articles'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            ),
          ),
        ),
        search_query: v.optional(
          v.pipe(
            v.string(),
            v.description('What the user searched for in search/filter in the header bar.'),
          ),
        ),
        filters: v.optional(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
              }),
            ),
          ),
        ),
        view_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the view type that is used. Defaults to tabular.'),
          ),
        ),
        view_query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            ),
          ),
        ),
        view_options: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Options of the views. The properties in here are controlled by the layout.',
            ),
          ),
        ),
        translation: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
