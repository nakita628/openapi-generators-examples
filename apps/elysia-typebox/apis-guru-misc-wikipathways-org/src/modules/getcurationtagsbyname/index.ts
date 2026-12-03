import { Elysia, t } from 'elysia'
import { GetcurationtagsbynameModel } from './model'

export const getcurationtagsbyname = new Elysia().get('/getCurationTagsByName', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcurationtagsbynameModel.getGetCurationTagsByNameQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Pathway list', 'Curation tags'],
    description:
      'getCurationTagsByNameGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    operationId: 'getGetCurationTagsByName',
  },
})
