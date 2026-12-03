import { Elysia, t } from 'elysia'
import { CommunitycontentModel } from './model'

export const communitycontent = new Elysia().get(
  '/CommunityContent/Get/:sort/:mediaFilter/:page',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: CommunitycontentModel.CommunityContentGetCommunityContentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['CommunityContent'],
      description: 'Returns community content.',
      operationId: 'CommunityContent.GetCommunityContent',
    },
  },
)
