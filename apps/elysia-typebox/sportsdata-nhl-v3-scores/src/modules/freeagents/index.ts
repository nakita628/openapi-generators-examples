import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { FreeagentsModel } from './model'

export const freeagents = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/FreeAgents', ({ params }) => { throw new Error('Not implemented') }, {
    params: FreeagentsModel.PlayerDetailsByFreeAgentParams,
    response: { 200: FreeagentsModel.PlayerDetailsByFreeAgentResponse200 },
    detail: {
      tags: [],
      summary: 'Player Details by Free Agent',
      operationId: 'PlayerDetailsByFreeAgent',
    },
  })
