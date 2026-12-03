import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { WorkerTrackSchema } from '../components'

export const workerTracksHandler = new Hono().get(
  '/worker_tracks/',
  describeRoute({
    operationId: 'worker_tracks_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WorkerTrackSchema))),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WorkerTrackSchema))),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['worker_tracks'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
        end_time__date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_time__date_or_isnull: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_time__gt: Schema.optionalKey(Schema.String),
        end_time__gt_or_isnull: Schema.optionalKey(Schema.String),
        end_time__gte: Schema.optionalKey(Schema.String),
        end_time__gte_or_isnull: Schema.optionalKey(Schema.String),
        end_time__lt: Schema.optionalKey(Schema.String),
        end_time__lt_or_isnull: Schema.optionalKey(Schema.String),
        end_time__lte: Schema.optionalKey(Schema.String),
        end_time__lte_or_isnull: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
        start_time__date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_time__date_or_isnull: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_time__gt: Schema.optionalKey(Schema.String),
        start_time__gt_or_isnull: Schema.optionalKey(Schema.String),
        start_time__gte: Schema.optionalKey(Schema.String),
        start_time__gte_or_isnull: Schema.optionalKey(Schema.String),
        start_time__lt: Schema.optionalKey(Schema.String),
        start_time__lt_or_isnull: Schema.optionalKey(Schema.String),
        start_time__lte: Schema.optionalKey(Schema.String),
        start_time__lte_or_isnull: Schema.optionalKey(Schema.String),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
