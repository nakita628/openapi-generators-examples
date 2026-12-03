import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  describeRoute({
    summary: 'preview schedule',
    operationId: 'previewSchedule',
    tags: ['schedule'],
    responses: {
      '200': {
        description: 'List of 5 estimated upcoming execution events (in UTC)',
        content: {
          'application/json': {
            schema: resolver(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    v.object({ schedule: v.string(), timezone: v.string(), cron_version: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
