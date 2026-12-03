import { Elysia } from 'elysia'
import { ScoreSchema, StadiumSchema } from '../../components/schemas'
import { SimulatedscoresModel } from './model'

export const simulatedscores = new Elysia()
  .model({ Score: ScoreSchema, Stadium: StadiumSchema })
  .get('/:format/SimulatedScores/:numberofplays', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulatedscoresModel.ScoresByWeekSimulationParams,
    response: { 200: SimulatedscoresModel.ScoresByWeekSimulationResponse200 },
    detail: {
      tags: [],
      summary: 'Scores by Week Simulation',
      description:
        'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'ScoresByWeekSimulation',
    },
  })
