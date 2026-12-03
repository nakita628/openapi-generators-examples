import { Elysia } from 'elysia'
import {
  BoxScoreV3Schema,
  FantasyDefenseGameSchema,
  PlayerGameSchema,
  QuarterSchema,
  ScoreSchema,
  ScoringDetailSchema,
  ScoringPlaySchema,
  StadiumSchema,
  TeamGameSchema,
} from '../../components/schemas'
import { Simulatedboxscoresv3Model } from './model'

export const simulatedboxscoresv3 = new Elysia()
  .model({
    BoxScoreV3: BoxScoreV3Schema,
    FantasyDefenseGame: FantasyDefenseGameSchema,
    PlayerGame: PlayerGameSchema,
    Quarter: QuarterSchema,
    Score: ScoreSchema,
    ScoringDetail: ScoringDetailSchema,
    ScoringPlay: ScoringPlaySchema,
    Stadium: StadiumSchema,
    TeamGame: TeamGameSchema,
  })
  .get('/:format/SimulatedBoxScoresV3/:numberofplays', ({ params }) => { throw new Error('Not implemented') }, {
    params: Simulatedboxscoresv3Model.BoxScoresVSimulationParams,
    response: { 200: Simulatedboxscoresv3Model.BoxScoresVSimulationResponse200 },
    detail: {
      tags: [],
      summary: 'Box Scores V3 Simulation',
      description:
        'Gets simulated live box scores of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'BoxScoresVSimulation',
    },
  })
