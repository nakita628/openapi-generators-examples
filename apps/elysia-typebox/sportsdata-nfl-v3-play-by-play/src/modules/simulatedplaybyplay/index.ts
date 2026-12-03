import { Elysia } from 'elysia'
import {
  PlaySchema,
  PlayByPlaySchema,
  PlayStatSchema,
  QuarterSchema,
  ScoreSchema,
  ScoringPlaySchema,
  StadiumSchema,
} from '../../components/schemas'
import { SimulatedplaybyplayModel } from './model'

export const simulatedplaybyplay = new Elysia()
  .model({
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    PlayStat: PlayStatSchema,
    Quarter: QuarterSchema,
    Score: ScoreSchema,
    ScoringPlay: ScoringPlaySchema,
    Stadium: StadiumSchema,
  })
  .get('/:format/SimulatedPlayByPlay/:numberofplays', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulatedplaybyplayModel.PlayByPlaySimulationParams,
    response: { 200: SimulatedplaybyplayModel.PlayByPlaySimulationResponse200 },
    detail: {
      tags: [],
      summary: 'Play By Play Simulation',
      description:
        'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'PlayByPlaySimulation',
    },
  })
