import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workerTracksHandler = new Hono().get(
  '/worker_tracks/',
  sValidator(
    'query',
    v.partial(
      v.object({
        created_at__date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        created_at__date_or_isnull: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        created_at__gt: v.string(),
        created_at__gt_or_isnull: v.string(),
        created_at__gte: v.string(),
        created_at__gte_or_isnull: v.string(),
        created_at__lt: v.string(),
        created_at__lt_or_isnull: v.string(),
        created_at__lte: v.string(),
        created_at__lte_or_isnull: v.string(),
        end_time__date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_time__date_or_isnull: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_time__gt: v.string(),
        end_time__gt_or_isnull: v.string(),
        end_time__gte: v.string(),
        end_time__gte_or_isnull: v.string(),
        end_time__lt: v.string(),
        end_time__lt_or_isnull: v.string(),
        end_time__lte: v.string(),
        end_time__lte_or_isnull: v.string(),
        format: v.picklist(['json', 'xlsx']),
        start_time__date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        start_time__date_or_isnull: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        start_time__gt: v.string(),
        start_time__gt_or_isnull: v.string(),
        start_time__gte: v.string(),
        start_time__gte_or_isnull: v.string(),
        start_time__lt: v.string(),
        start_time__lt_or_isnull: v.string(),
        start_time__lte: v.string(),
        start_time__lte_or_isnull: v.string(),
        updated_at__date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        updated_at__date_or_isnull: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        updated_at__gt: v.string(),
        updated_at__gt_or_isnull: v.string(),
        updated_at__gte: v.string(),
        updated_at__gte_or_isnull: v.string(),
        updated_at__lt: v.string(),
        updated_at__lt_or_isnull: v.string(),
        updated_at__lte: v.string(),
        updated_at__lte_or_isnull: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
