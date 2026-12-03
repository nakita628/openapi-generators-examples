import { Elysia, t } from 'elysia'
import { RegionsSchema, ArrayofstringsSchema } from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({ Regions: RegionsSchema, Arrayofstrings: ArrayofstringsSchema })
  .get('/regions/:source_language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.getRegionsBySource_languageParams,
    headers: RegionsModel.getRegionsBySource_languageHeaders,
    response: { 200: 'Regions', 404: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available regions in a monolingual dataset',
      description:
        'Returns a list of the available [regions](documentation/glossary?term=regions) for a given monolingual language dataset.\n',
      operationId: 'getRegionsBySource_language',
    },
  })
