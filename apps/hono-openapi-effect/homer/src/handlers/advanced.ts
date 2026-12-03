import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdResponseSchema,
  GlobalSettingUpsertSchema,
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    describeRoute({
      tags: ['Settings'],
      summary: 'List global settings',
      operationId: 'advancedList',
      responses: {
        '200': {
          description: 'List of global settings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GlobalSettingListResponseSchema)),
            },
          },
        },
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
          'filter[category]': Schema.optionalKey(Schema.String),
          'filter[param]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create global setting (admin)',
      operationId: 'advancedCreate',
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
    validator('json', Schema.toStandardSchemaV1(GlobalSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get global setting by GUID',
      operationId: 'advancedGet',
      responses: {
        '200': {
          description: 'Global setting',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GlobalSettingResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update global setting (admin)',
      operationId: 'advancedUpdate',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GlobalSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete global setting (admin)',
      operationId: 'advancedDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
