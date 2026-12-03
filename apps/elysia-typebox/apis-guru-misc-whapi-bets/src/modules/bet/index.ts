import { Elysia } from 'elysia'
import {
  BetSchema,
  BetDelayedSchema,
  BetDelayedResponseSchema,
  BetPlacedSchema,
  BetPlacedResponseSchema,
  ComplexBetRequestBodySchema,
  ErrorSchema,
  ErrorsSchema,
  LegSchema,
  PartSchema,
  SingleBetRequestBodySchema,
  SolutionSchema,
} from '../../components/schemas'
import { BetModel } from './model'

export const bet = new Elysia()
  .model({
    Bet: BetSchema,
    BetDelayed: BetDelayedSchema,
    BetDelayedResponse: BetDelayedResponseSchema,
    BetPlaced: BetPlacedSchema,
    BetPlacedResponse: BetPlacedResponseSchema,
    ComplexBetRequestBody: ComplexBetRequestBodySchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Leg: LegSchema,
    Part: PartSchema,
    SingleBetRequestBody: SingleBetRequestBodySchema,
    Solution: SolutionSchema,
  })
  .post('/bet/complex', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BetModel.placeComplexBetQuery,
    headers: BetModel.placeComplexBetHeaders,
    body: 'ComplexBetRequestBody',
    response: { 200: 'BetPlacedResponse', 202: 'BetDelayedResponse', 400: 'Errors' },
    detail: {
      tags: ['Bets'],
      summary: 'Places a multiple or a complex bet.',
      description: 'Places a multiple or a complex bet.',
      operationId: 'placeComplexBet',
    },
  })
  .post('/bet/single', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BetModel.placeSingleBetQuery,
    headers: BetModel.placeSingleBetHeaders,
    body: 'SingleBetRequestBody',
    response: { 200: 'BetPlacedResponse', 202: 'BetDelayedResponse', 400: 'Errors' },
    detail: {
      tags: ['Bets'],
      summary: 'Places a single bet',
      description:
        'Places a single bet. When placing a single bet using live inplay bets, the system might generate a bet delay to allow a time margin to negate the effects of major changes (for example, goals) to the market. Note that the amount of bet delay will vary by category and event type. A delayedBetId will be recieved that can be used to resubmit the bet.',
      operationId: 'placeSingleBet',
    },
  })
