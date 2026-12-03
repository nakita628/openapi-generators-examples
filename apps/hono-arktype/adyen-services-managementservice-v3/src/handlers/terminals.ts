import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'searchQuery?': 'string',
        'otpQuery?': 'string',
        'countries?': 'string',
        'merchantIds?': 'string',
        'storeIds?': 'string',
        'brandModels?': 'string',
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    sValidator('param', type({ terminalId: 'string' })),
    sValidator('json', TerminalReassignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', type({ terminalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', type({ terminalId: 'string' })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', type({ terminalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', type({ terminalId: 'string' })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    sValidator('param', type({ terminalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    sValidator('param', type({ terminalId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
