import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    describeRoute({
      tags: ['Notices'],
      summary: 'Get Notices',
      description:
        '**Access:** Admin role required.\n\nGet notices, most severe first.\n\nArgs:\n    include_hidden: Also return acknowledged and muted notices, for the\n        hidden list\n\nReturns:\n    The notices',
      operationId: 'get_notices_notices_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_hidden: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notices/stats',
    describeRoute({
      tags: ['Notices'],
      summary: 'Get Notice Stats',
      description:
        '**Access:** Admin role required.\n\nGet lifetime occurrence counts per notice kind.',
      operationId: 'get_notice_stats_notices_stats_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notices/muted_checks',
    describeRoute({
      tags: ['Notices'],
      summary: 'Get Muted Checks',
      description:
        '**Access:** Admin role required.\n\nGet the muted config and stream check rows, newest first.',
      operationId: 'get_muted_checks_notices_muted_checks_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notices/hidden',
    describeRoute({
      tags: ['Notices'],
      summary: 'Unhide All Notices',
      description:
        '**Access:** Admin role required.\n\nShow every acknowledged and muted notice and check row again.',
      operationId: 'unhide_all_notices_notices_hidden_delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notices/:notice_id/acknowledge',
    describeRoute({
      tags: ['Notices'],
      summary: 'Acknowledge Notice',
      description:
        '**Access:** Admin role required.\n\nHide a notice until it happens again.\n\nConfig and stream check rows and the update notice never repeat, so they\ncan only be muted.',
      operationId: 'acknowledge_notice_notices__notice_id__acknowledge_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notices/:notice_id/mute',
    describeRoute({
      tags: ['Notices'],
      summary: 'Mute Notice',
      description:
        '**Access:** Admin role required.\n\nHide a notice or a config or stream check row for good.',
      operationId: 'mute_notice_notices__notice_id__mute_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notices/:notice_id/hidden',
    describeRoute({
      tags: ['Notices'],
      summary: 'Unhide Notice',
      description:
        '**Access:** Admin role required.\n\nShow an acknowledged or muted notice or check row again.',
      operationId: 'unhide_notice_notices__notice_id__hidden_delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
