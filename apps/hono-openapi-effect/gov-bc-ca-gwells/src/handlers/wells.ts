import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

export const wellsHandler = new Hono()
  .get(
    '/wells/',
    describeRoute({
      description: 'returns a list of wells',
      operationId: 'wells_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                    results: Schema.Array(WellListSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/tags/',
    describeRoute({
      description: 'seach for wells by tag or owner',
      operationId: 'wells_tags_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WellTagSearchSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:tag/files',
    describeRoute({
      description: 'list files found for the well identified in the uri',
      operationId: 'wells_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    private: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    public: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['wells'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:well_tag_number',
    describeRoute({
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
      operationId: 'wells_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WellDetailSchema)) },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          well_tag_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
