import { Elysia, t } from 'elysia'
import { CardResumeSchema, StringEndpointSchema } from '../../components/schemas'
import { IllustratorsModel } from './model'

export const illustrators = new Elysia()
  .model({ CardResume: CardResumeSchema, StringEndpoint: StringEndpointSchema })
  .get('/illustrators', () => { throw new Error('Not implemented') }, {
    response: { 200: IllustratorsModel.getIllustratorsResponse200 },
    detail: { tags: ['filters'], operationId: 'getIllustrators' },
  })
  .get('/illustrators/:illustrator', ({ params }) => { throw new Error('Not implemented') }, {
    params: IllustratorsModel.getIllustratorsByIllustratorParams,
    response: { 200: 'StringEndpoint', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getIllustratorsByIllustrator' },
  })
