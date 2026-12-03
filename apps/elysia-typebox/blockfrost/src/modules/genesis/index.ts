import { Elysia } from 'elysia'
import { GenesisContentSchema } from '../../components/schemas'
import { GenesisModel } from './model'

export const genesis = new Elysia()
  .model({ GenesisContent: GenesisContentSchema })
  .get('/genesis', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GenesisContent',
      400: GenesisModel.getGenesisResponse400,
      403: GenesisModel.getGenesisResponse403,
      418: GenesisModel.getGenesisResponse418,
      429: GenesisModel.getGenesisResponse429,
      500: GenesisModel.getGenesisResponse500,
    },
    detail: {
      tags: ['Cardano » Ledger'],
      summary: 'Blockchain genesis',
      description: 'Return the information about blockchain genesis.',
      operationId: 'getGenesis',
    },
  })
