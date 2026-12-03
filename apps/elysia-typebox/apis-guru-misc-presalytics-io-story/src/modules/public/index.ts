import { Elysia, t } from 'elysia'
import { ProblemDetailSchema } from '../../components/schemas'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema })
  .get('/:id/public', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.story_id_publicParams,
    response: { 200: PublicModel.story_id_publicResponse200, 302: t.Void(), 400: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Public Link to Story Reveal.js Document',
      description:
        'returns an html document containing a reveal.js epresentation of the story, if the story if set to is_public = True',
      operationId: 'story_id_public',
    },
  })
