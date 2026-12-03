import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LeaveApplicationSchema } from '../components'

export const leaveApplicationsHandler = new Hono()
  .get(
    '/LeaveApplications',
    tbValidator(
      'query',
      Type.Object({
        where: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Array(LeaveApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveApplications/v2',
    tbValidator(
      'query',
      Type.Object({
        where: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveApplications/:LeaveApplicationID',
    tbValidator(
      'param',
      Type.Object({
        LeaveApplicationID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID',
    tbValidator(
      'param',
      Type.Object({
        LeaveApplicationID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Array(LeaveApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/approve',
    tbValidator(
      'param',
      Type.Object({
        LeaveApplicationID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/reject',
    tbValidator(
      'param',
      Type.Object({
        LeaveApplicationID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
