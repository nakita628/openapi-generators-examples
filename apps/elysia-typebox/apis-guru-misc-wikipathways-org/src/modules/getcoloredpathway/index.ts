import { Elysia, t } from 'elysia'
import { GetcoloredpathwayModel } from './model'

export const getcoloredpathway = new Elysia().get('/getColoredPathway', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcoloredpathwayModel.getGetColoredPathwayQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Download'],
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    operationId: 'getGetColoredPathway',
  },
})
