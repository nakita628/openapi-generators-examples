import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(PresetsSchema)),
                    meta: Schema.optionalKey(MetadataSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          groupBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
          backlink: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          meta: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.Literals(['total_count', 'filter_count']))),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PresetsSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String.annotate({
            description: 'What collection this collection preset is used for.',
            jsonSchemaExamples: ['articles'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              jsonSchemaExamples: ['Highly rated articles'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
              jsonSchemaExamples: [null],
            }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({
              description: 'What the user searched for in search/filter in the header bar.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['aHKLAakdVghzD'] }),
                ),
                field: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['rating'] }),
                ),
                operator: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gte'] }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4.5] }),
                ),
              }),
            ),
          ),
          layout: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the view type that is used.' }),
          ),
          layout_query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            }),
          ),
          layout_options: Schema.optionalKey(
            Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(PresetsSchema)) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keys: Schema.optionalKey(Schema.Array(Schema.String)),
          data: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.String.annotate({
                description: 'What collection this collection preset is used for.',
                jsonSchemaExamples: ['articles'],
              }),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                  jsonSchemaExamples: ['Highly rated articles'],
                }),
              ),
              role: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                  jsonSchemaExamples: [null],
                }),
              ),
              search: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'What the user searched for in search/filter in the header bar.',
                }),
              ),
              filters: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['aHKLAakdVghzD'] }),
                    ),
                    field: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['rating'] }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['gte'] }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4.5] }),
                    ),
                  }),
                ),
              ),
              layout: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the view type that is used.' }),
              ),
              layout_query: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
                }),
              ),
              layout_options: Schema.optionalKey(
                Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PresetsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PresetsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String.annotate({
            description: 'What collection this collection preset is used for.',
            jsonSchemaExamples: ['articles'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              jsonSchemaExamples: ['Highly rated articles'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            }),
          ),
          search_query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'What the user searched for in search/filter in the header bar.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['rating'] }),
                ),
                operator: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gte'] }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4.5] }),
                ),
              }),
            ),
          ),
          view_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the view type that is used. Defaults to tabular.',
            }),
          ),
          view_query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            }),
          ),
          view_options: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Options of the views. The properties in here are controlled by the layout.',
            }),
          ),
          translation: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
