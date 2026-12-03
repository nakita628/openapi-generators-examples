import { Elysia, t } from 'elysia'
import { GetcurationtagsModel } from './model'

export const getcurationtags = new Elysia().get('/getCurationTags', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcurationtagsModel.getGetCurationTagsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Pathway information', 'Curation tags'],
    description:
      'getCurationTagsGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    operationId: 'getGetCurationTags',
  },
})
