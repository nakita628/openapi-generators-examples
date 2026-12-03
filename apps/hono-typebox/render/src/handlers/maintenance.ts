import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    tbValidator(
      'query',
      Type.Object({
        resourceId: Type.Optional(
          Type.Array(
            Type.String({
              description:
                'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
            }),
          ),
        ),
        ownerId: Type.Optional(Type.Array(Type.String())),
        state: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('scheduled'),
              Type.Literal('in_progress'),
              Type.Literal('user_fix_required'),
              Type.Literal('cancelled'),
              Type.Literal('succeeded'),
              Type.Literal('failed'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance/:maintenanceRunID',
    tbValidator(
      'param',
      Type.Object({
        maintenanceRunID: Type.String({
          pattern: '^mrn-[0-9a-z]{20}$',
          examples: ['mrn-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/maintenance/:maintenanceRunID',
    tbValidator(
      'json',
      Type.Object({
        scheduledAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/maintenance/:maintenanceRunID/trigger', (c) => { throw new Error('Not implemented') })
