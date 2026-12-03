import { Elysia } from 'elysia'
import {
  BetSlipRequestSchema,
  BetSlipResponseSchema,
  BetslipbetSchema,
  BetsliplegSchema,
  BetslippartSchema,
  FreeBetDetailSchema,
  LegSchema,
  PartSchema,
} from '../../components/schemas'
import { BetslipsModel } from './model'

export const betslips = new Elysia()
  .model({
    BetSlipRequest: BetSlipRequestSchema,
    BetSlipResponse: BetSlipResponseSchema,
    Betslipbet: BetslipbetSchema,
    Betslipleg: BetsliplegSchema,
    Betslippart: BetslippartSchema,
    FreeBetDetail: FreeBetDetailSchema,
    Leg: LegSchema,
    Part: PartSchema,
  })
  .post('/betslips', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BetslipsModel.validateBetslipQuery,
    headers: BetslipsModel.validateBetslipHeaders,
    body: 'BetSlipRequest',
    response: { 200: 'BetSlipResponse' },
    detail: {
      tags: ['Bets'],
      description:
        'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
      operationId: 'validateBetslip',
    },
  })
