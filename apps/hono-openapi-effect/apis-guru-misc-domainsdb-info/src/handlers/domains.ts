import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    describeRoute({
      operationId: 'get_search_domain_item',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultsSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'api_key is not valid' },
        '404': { description: 'Results not found' },
      },
      summary: 'Domains Database Search',
      tags: ['domains/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          domain: Schema.optionalKey(Schema.String),
          zone: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          isDead: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          A: Schema.optionalKey(Schema.String),
          NS: Schema.optionalKey(Schema.String),
          CNAME: Schema.optionalKey(Schema.String),
          MX: Schema.optionalKey(Schema.String),
          TXT: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id',
    describeRoute({
      operationId: 'get_tld_domain_item',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultsSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get TLD records',
      tags: ['domains/'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          domain: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          isDead: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          A: Schema.optionalKey(Schema.String),
          NS: Schema.optionalKey(Schema.String),
          CNAME: Schema.optionalKey(Schema.String),
          MX: Schema.optionalKey(Schema.String),
          TXT: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download Whole Dataset for TLD',
      tags: ['domains/'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultsSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Domains Search for TLD',
      tags: ['domains/'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          domain: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          isDead: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          A: Schema.optionalKey(Schema.String),
          NS: Schema.optionalKey(Schema.String),
          CNAME: Schema.optionalKey(Schema.String),
          MX: Schema.optionalKey(Schema.String),
          TXT: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultsSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get added domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download added domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultsSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get deleted domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download deleted domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/list',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UpdateModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'List of updates',
      tags: ['domains/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
