import { Elysia, t } from 'elysia'
import { UpdatepathwayModel } from './model'

export const updatepathway = new Elysia().get('/updatePathway', ({ query }) => { throw new Error('Not implemented') }, {
  query: UpdatepathwayModel.getUpdatePathwayQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Write (create/update/delete)', 'All functions'],
    description:
      'updatePathwayUpdate a pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    operationId: 'getUpdatePathway',
  },
})
