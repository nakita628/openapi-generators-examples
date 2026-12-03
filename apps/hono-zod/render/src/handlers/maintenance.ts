import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    sValidator(
      'query',
      z.object({
        resourceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .meta({
                  description:
                    'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
                }),
            ),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'scheduled',
                'in_progress',
                'user_fix_required',
                'cancelled',
                'succeeded',
                'failed',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance/:maintenanceRunID',
    sValidator(
      'param',
      z.object({
        maintenanceRunID: z
          .string()
          .regex(/^mrn-[0-9a-z]{20}$/)
          .meta({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/maintenance/:maintenanceRunID',
    sValidator(
      'json',
      z.object({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/maintenance/:maintenanceRunID/trigger', (c) => { throw new Error('Not implemented') })
