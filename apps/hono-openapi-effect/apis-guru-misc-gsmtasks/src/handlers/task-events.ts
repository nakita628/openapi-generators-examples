import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PaginatedTaskEventSerializerV2ListSchema,
  TaskEventSerializerV2Schema,
} from '../components'

export const taskEventsHandler = new Hono()
  .get(
    '/task_events/',
    describeRoute({
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
      operationId: 'task_events_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTaskEventSerializerV2ListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTaskEventSerializerV2ListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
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
          event: Schema.optionalKey(
            Schema.Literals([
              'create',
              'assign',
              'unassign',
              'reject',
              'accept',
              'unaccept',
              'transit',
              'activate',
              'complete',
              'fail',
              'cancel',
              'assignee_near',
              'assignee_away',
              'updated',
            ]),
          ),
          event__in: Schema.optionalKey(Schema.String),
          field: Schema.optionalKey(Schema.Literals(['', 'state', 'assignee_proximity'])),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          from_state: Schema.optionalKey(
            Schema.Literals([
              'unassigned',
              'assigned',
              'accepted',
              'transit',
              'active',
              'completed',
              'failed',
              'cancelled',
              'away',
              'near',
            ]),
          ),
          from_state__in: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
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
          task: Schema.optionalKey(Schema.String),
          task__account: Schema.optionalKey(Schema.String),
          to_state: Schema.optionalKey(
            Schema.Literals([
              'unassigned',
              'assigned',
              'accepted',
              'transit',
              'active',
              'completed',
              'failed',
              'cancelled',
              'away',
              'near',
            ]),
          ),
          to_state__in: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_events/:id/',
    describeRoute({
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
      operationId: 'task_events_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskEventSerializerV2Schema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskEventSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
