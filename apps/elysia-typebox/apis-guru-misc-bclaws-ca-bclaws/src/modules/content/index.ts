import { Elysia, t } from 'elysia'
import { ContentModel } from './model'

export const content = new Elysia()
  .get('/content/:aspectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContentModel.getContentByAspectIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['content'],
      summary:
        "Describes the documents and directories available within a specific 'aspect' (content group) of the BCLaws library",
      operationId: 'getContentByAspectId',
    },
  })
  .get('/content/:aspectId/:civixDocumentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContentModel.getContentByAspectIdByCivixDocumentIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['content'],
      summary:
        'Lists the metadata available for the specified index or directory from the BCLaws legislative respository',
      operationId: 'getContentByAspectIdByCivixDocumentId',
    },
  })
