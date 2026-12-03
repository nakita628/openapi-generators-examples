import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  LogoSchema,
  ScheduleTerminalActionsRequestSchema,
  TerminalReassignmentRequestSchema,
  TerminalSettingsSchema,
} from '../components'

export const terminalsHandler = new Hono()
  .get(
    '/terminals',
    sValidator(
      'query',
      v.partial(
        v.object({
          searchQuery: v.string(),
          otpQuery: v.string(),
          countries: v.string(),
          merchantIds: v.string(),
          storeIds: v.string(),
          brandModels: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/scheduleActions',
    sValidator('json', ScheduleTerminalActionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/reassign',
    sValidator('param', v.object({ terminalId: v.string() })),
    sValidator('json', TerminalReassignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', v.object({ terminalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', v.object({ terminalId: v.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', v.object({ terminalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', v.object({ terminalId: v.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    sValidator('param', v.object({ terminalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    sValidator('param', v.object({ terminalId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
