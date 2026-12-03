import { Elysia } from 'elysia'
import { BridgeInfoSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ BridgeInfo: BridgeInfoSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BridgeInfo' },
    detail: {
      tags: [],
      description: 'Retrieves information about the HTTP Bridge instance, in JSON format.',
      operationId: 'info',
    },
  })
