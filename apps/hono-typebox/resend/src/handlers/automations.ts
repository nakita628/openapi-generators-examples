import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAutomationRequestSchema, PatchAutomationRequestSchema } from '../components'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/automations', tbValidator('json', CreateAutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/automations/:automation_id',
    tbValidator('param', Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:automation_id',
    tbValidator('param', Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:automation_id',
    tbValidator('param', Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/duplicate',
    tbValidator('param', Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/stop',
    tbValidator('param', Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs',
    tbValidator('param', Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs/:run_id',
    tbValidator(
      'param',
      Type.Object({
        automation_id: Type.String({ format: 'uuid' }),
        run_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/runs/:run_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        automation_id: Type.String({ format: 'uuid' }),
        run_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
