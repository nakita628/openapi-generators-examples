import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    sValidator(
      'query',
      v.partial(
        v.object({
          resourceId: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
                ),
              ),
            ),
          ),
          ownerId: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          state: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'scheduled',
                'in_progress',
                'user_fix_required',
                'cancelled',
                'succeeded',
                'failed',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance/:maintenanceRunID',
    sValidator(
      'param',
      v.object({
        maintenanceRunID: v.pipe(
          v.pipe(v.string(), v.regex(/^mrn-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/maintenance/:maintenanceRunID',
    sValidator(
      'json',
      v.partial(
        v.object({
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/maintenance/:maintenanceRunID/trigger', (c) => { throw new Error('Not implemented') })
