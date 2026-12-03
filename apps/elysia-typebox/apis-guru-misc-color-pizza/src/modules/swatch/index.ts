import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SwatchModel } from './model'

export const swatch = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/swatch', ({ query }) => { throw new Error('Not implemented') }, {
    query: SwatchModel.getSwatchQuery,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: [],
      summary: 'Generate a color swatch for any color',
      operationId: 'getSwatch',
    },
  })
