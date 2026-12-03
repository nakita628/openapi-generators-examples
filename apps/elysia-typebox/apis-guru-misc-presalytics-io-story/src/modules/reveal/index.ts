import { Elysia, t } from 'elysia'
import { ProblemDetailSchema } from '../../components/schemas'
import { RevealModel } from './model'

export const reveal = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema })
  .get('/:id/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: RevealModel.story_id_revealParams,
    response: {
      200: RevealModel.story_id_revealResponse200,
      400: 'ProblemDetail',
      401: t.Void(),
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story'],
      summary: 'Story: Get Story at Reveal.js Document',
      description: 'returns an html document containing a reveal.js epresentation of the story',
      operationId: 'story_id_reveal',
    },
  })
