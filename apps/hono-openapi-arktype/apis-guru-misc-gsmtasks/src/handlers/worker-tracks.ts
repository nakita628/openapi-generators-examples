import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WorkerTrackSchema } from '../components'

export const workerTracksHandler = new Hono().get(
  '/worker_tracks/',
  describeRoute({
    operationId: 'worker_tracks_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(type(WorkerTrackSchema).array()) },
          'application/xlsx; version=2.4.13': { schema: resolver(type(WorkerTrackSchema).array()) },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['worker_tracks'],
  }),
  validator(
    'query',
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'end_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_time__gt?': 'string',
      'end_time__gt_or_isnull?': 'string',
      'end_time__gte?': 'string',
      'end_time__gte_or_isnull?': 'string',
      'end_time__lt?': 'string',
      'end_time__lt_or_isnull?': 'string',
      'end_time__lte?': 'string',
      'end_time__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'start_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_time__gt?': 'string',
      'start_time__gt_or_isnull?': 'string',
      'start_time__gte?': 'string',
      'start_time__gte_or_isnull?': 'string',
      'start_time__lt?': 'string',
      'start_time__lt_or_isnull?': 'string',
      'start_time__lte?': 'string',
      'start_time__lte_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
