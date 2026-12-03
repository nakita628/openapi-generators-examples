import { Elysia, t } from 'elysia'
import { ActionBuildsuggestersModel } from './model'

export const actionBuildsuggesters = new Elysia()
  .get('/#Action=BuildSuggesters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBuildsuggestersModel.GET_BuildSuggestersQuery,
    headers: ActionBuildsuggestersModel.GET_BuildSuggestersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Indexes the search suggestions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html#configuring-suggesters">Configuring Suggesters</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_BuildSuggesters',
    },
  })
  .post('/#Action=BuildSuggesters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBuildsuggestersModel.POST_BuildSuggestersQuery,
    headers: ActionBuildsuggestersModel.POST_BuildSuggestersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Indexes the search suggestions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html#configuring-suggesters">Configuring Suggesters</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_BuildSuggesters',
    },
  })
