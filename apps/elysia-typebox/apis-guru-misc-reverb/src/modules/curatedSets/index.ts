import { Elysia, t } from 'elysia'
import { CuratedSetsModel } from './model'

export const curatedSets = new Elysia().get('/curated_sets/:slug', ({ params }) => { throw new Error('Not implemented') }, {
  params: CuratedSetsModel.getCurated_setsBySlugParams,
  response: { default: t.Void() },
  detail: { tags: ['curated_sets'], operationId: 'getCurated_setsBySlug' },
})
