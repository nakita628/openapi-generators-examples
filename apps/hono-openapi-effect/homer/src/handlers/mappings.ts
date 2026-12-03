import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdResponseSchema,
  MappingSchemaSchema,
  MappingResponseSchema,
  MappingListResponseSchema,
  MappingFieldsResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
    describeRoute({
      tags: ['Mappings'],
      summary: 'List mappings',
      operationId: 'mappingsList',
      responses: {
        '200': {
          description: 'Mappings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MappingListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[hepid]': Schema.optionalKey(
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
          'filter[hep_alias]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mappings',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Create mapping (admin)',
      operationId: 'mappingsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MappingSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Mapping by ID',
      operationId: 'mappingsGet',
      responses: {
        '200': {
          description: 'Mapping',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MappingResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Update mapping (admin)',
      operationId: 'mappingsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MappingSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Delete mapping (admin)',
      operationId: 'mappingsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      operationId: 'mappingsFieldsList',
      responses: {
        '200': {
          description: 'Fields',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MappingFieldsResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hepid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          profile: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
