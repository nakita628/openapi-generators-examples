import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LogoSchema,
  ScheduleTerminalActionsRequestSchema,
  TerminalReassignmentRequestSchema,
  TerminalSettingsSchema,
} from '../components'

export const terminalsHandler = new Hono()
  .get(
    '/terminals',
    tbValidator(
      'query',
      Type.Object({
        searchQuery: Type.Optional(Type.String()),
        otpQuery: Type.Optional(Type.String()),
        countries: Type.Optional(Type.String()),
        merchantIds: Type.Optional(Type.String()),
        storeIds: Type.Optional(Type.String()),
        brandModels: Type.Optional(Type.String()),
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/scheduleActions',
    tbValidator('json', ScheduleTerminalActionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/reassign',
    tbValidator('param', Type.Object({ terminalId: Type.String() })),
    tbValidator('json', TerminalReassignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    tbValidator('param', Type.Object({ terminalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    tbValidator('param', Type.Object({ terminalId: Type.String() })),
    tbValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    tbValidator('param', Type.Object({ terminalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    tbValidator('param', Type.Object({ terminalId: Type.String() })),
    tbValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    tbValidator('param', Type.Object({ terminalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    tbValidator('param', Type.Object({ terminalId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
