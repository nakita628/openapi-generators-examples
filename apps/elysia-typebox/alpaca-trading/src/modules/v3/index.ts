import { Elysia, t } from 'elysia'
import {
  BicSchema,
  CalendarDaySchema,
  ClockSchema,
  ClockRespSchema,
  MarketAcronymSchema,
  MarketNameSchema,
  MarketTimezoneSchema,
  MicSchema,
  PhaseSchema,
  PublicCalendarRespSchema,
  PublicMarketSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    Bic: BicSchema,
    CalendarDay: CalendarDaySchema,
    Clock: ClockSchema,
    ClockResp: ClockRespSchema,
    MarketAcronym: MarketAcronymSchema,
    MarketName: MarketNameSchema,
    MarketTimezone: MarketTimezoneSchema,
    Mic: MicSchema,
    Phase: PhaseSchema,
    PublicCalendarResp: PublicCalendarRespSchema,
    PublicMarket: PublicMarketSchema,
  })
  .get('/v3/calendar/:market', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.CalendarParams,
    query: V3Model.CalendarQuery,
    response: { 200: 'PublicCalendarResp', 400: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Calendar'],
      summary: 'Get Market Calendar',
      description: 'This endpoint returns the market calendar.',
      operationId: 'Calendar',
    },
  })
  .get('/v3/clock', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ClockQuery,
    response: { 200: 'ClockResp', 400: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Calendar'],
      summary: 'Get Market Clock',
      description:
        "This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.\n",
      operationId: 'Clock',
    },
  })
