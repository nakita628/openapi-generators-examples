import { Elysia } from 'elysia'
import {
  BetHistoryResponseSchema,
  ErrorSchema,
  ErrorsSchema,
  HistoryBetsSchema,
  PlacedBetSchema,
  PlacedBetLegSchema,
  PlacedBetPartSchema,
  PriceFormattedSchema,
  SolutionSchema,
} from '../../components/schemas'
import { HistoryModel } from './model'

export const history = new Elysia()
  .model({
    BetHistoryResponse: BetHistoryResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    HistoryBets: HistoryBetsSchema,
    PlacedBet: PlacedBetSchema,
    PlacedBetLeg: PlacedBetLegSchema,
    PlacedBetPart: PlacedBetPartSchema,
    PriceFormatted: PriceFormattedSchema,
    Solution: SolutionSchema,
  })
  .get('/history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HistoryModel.getBetHistoryQuery,
    headers: HistoryModel.getBetHistoryHeaders,
    response: { 200: 'BetHistoryResponse', 404: 'Errors' },
    detail: {
      tags: ['Bets'],
      summary: 'Retrieves the customer’s bet history.',
      description:
        'Retrieves the customer’s bet history. Options are available to organise the history in terms of date, bet type and settled and unsettled bets. The maximum number of bets and bet history pages retrieved can also be set.',
      operationId: 'getBetHistory',
    },
  })
