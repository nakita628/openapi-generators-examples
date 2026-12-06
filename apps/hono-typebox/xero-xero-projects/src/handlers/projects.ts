import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ProjectCreateOrUpdateSchema,
  ProjectPatchSchema,
  ChargeTypeSchema,
  TaskCreateOrUpdateSchema,
  TimeEntryCreateOrUpdateSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/Projects',
    tbValidator(
      'query',
      Type.Object({
        projectIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        contactID: Type.Optional(Type.String({ format: 'uuid' })),
        states: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['100'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProjectCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProjectCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProjectPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Tasks',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['10'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        taskIds: Type.Optional(Type.String()),
        chargeType: Type.Optional(ChargeTypeSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects/:projectId/Tasks',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TaskCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Tasks/:taskId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        taskId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId/Tasks/:taskId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        taskId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TaskCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Projects/:projectId/Tasks/:taskId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        taskId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Time',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        taskId: Type.Optional(Type.String({ format: 'uuid' })),
        invoiceId: Type.Optional(Type.String({ format: 'uuid' })),
        contactId: Type.Optional(Type.String({ format: 'uuid' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['10'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        states: Type.Optional(Type.Array(Type.String())),
        isChargeable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dateAfterUtc: Type.Optional(Type.String({ format: 'date-time' })),
        dateBeforeUtc: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects/:projectId/Time',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TimeEntryCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Time/:timeEntryId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        timeEntryId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId/Time/:timeEntryId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        timeEntryId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TimeEntryCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Projects/:projectId/Time/:timeEntryId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        timeEntryId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
