import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        searchQuery: z.string().exactOptional(),
        otpQuery: z.string().exactOptional(),
        countries: z.string().exactOptional(),
        merchantIds: z.string().exactOptional(),
        storeIds: z.string().exactOptional(),
        brandModels: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
    sValidator('param', z.object({ terminalId: z.string() })),
    sValidator('json', TerminalReassignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', z.object({ terminalId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', z.object({ terminalId: z.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', z.object({ terminalId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', z.object({ terminalId: z.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    sValidator('param', z.object({ terminalId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    sValidator('param', z.object({ terminalId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
