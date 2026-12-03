import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { SuffixesModel } from './model'

export const suffixes = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/suffixes', () => { throw new Error('Not implemented') }, {
    response: { 200: SuffixesModel.getSuffixesResponse200 },
    detail: { tags: ['filters'], operationId: 'getSuffixes' },
  })
  .get('/suffixes/:suffix', ({ params }) => { throw new Error('Not implemented') }, {
    params: SuffixesModel.getSuffixesBySuffixParams,
    response: { 200: SuffixesModel.getSuffixesBySuffixResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getSuffixesBySuffix' },
  })
