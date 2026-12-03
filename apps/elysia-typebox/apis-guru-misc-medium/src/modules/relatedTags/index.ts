import { Elysia } from 'elysia'
import { RelatedTagsModel } from './model'

export const relatedTags = new Elysia().get('/related_tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
  params: RelatedTagsModel.getRelated_tagsByTagParams,
  response: { 200: RelatedTagsModel.getRelated_tagsByTagResponse200 },
  detail: {
    tags: ['Misc'],
    summary: 'Get Related Tags',
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
    operationId: 'getRelated_tagsByTag',
  },
})
