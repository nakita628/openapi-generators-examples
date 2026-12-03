import { Elysia, t } from 'elysia'
import { SimilarModel } from './model'

export const similar = new Elysia().get('/similar', ({ query }) => { throw new Error('Not implemented') }, {
  query: SimilarModel.getSimilarQuery,
  response: {
    200: t.Void(),
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    406: t.Void(),
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    description:
      'Returns questions which are similar to a hypothetical one based on a title and tag combination.\n \nThis method is roughly equivalent to a site\'s related questions suggestion on the ask page.\n \nThis method is useful for correlating data outside of a Stack Exchange site with similar content within one.\n \nNote that title must always be passed as a parameter. tagged and nottagged are optional, semi-colon delimited lists of tags.\n \nIf tagged is passed it is treated as a preference, there is no guarantee that questions returned will have any of those tags. nottagged is treated as a requirement, no questions will be returned with those tags.\n \nThe sorts accepted by this method operate on the follow fields of the question object:\n - activity - last_activity_date\n - creation - creation_date\n - votes - score\n - relevance - order by "how similar" the questions are, most likely candidate first with a descending order Does not accept min or max\n  activity is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n\n \nThis method returns a list of questions.\n',
    operationId: 'getSimilar',
  },
})
