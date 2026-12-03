import { Elysia } from 'elysia'
import { SpellSchema } from '../../components/schemas'
import { SpellsModel } from './model'

export const spells = new Elysia()
  .model({ Spell: SpellSchema })
  .get('/:format/Spells', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpellsModel.SpellsParams,
    response: { 200: SpellsModel.SpellsResponse200 },
    detail: {
      tags: [],
      summary: 'Spells',
      description: 'Areas (Countries)',
      operationId: 'Spells',
    },
  })
