import { Elysia, t } from 'elysia'
import { CreatepathwayModel } from './model'

export const createpathway = new Elysia().post('/createPathway', ({ query }) => { throw new Error('Not implemented') }, {
  query: CreatepathwayModel.postCreatePathwayQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Write (create/update/delete)'],
    description:
      'createPathwayCreate a new pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    operationId: 'postCreatePathway',
  },
})
