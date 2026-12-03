import { Elysia, t } from 'elysia'
import { GetontologytermsbypathwayModel } from './model'

export const getontologytermsbypathway = new Elysia().get(
  '/getOntologyTermsByPathway',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: GetontologytermsbypathwayModel.getGetOntologyTermsByPathwayQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pathway information', 'Curation tags', 'All functions'],
      description: 'getOntologyTermsByPathway',
      operationId: 'getGetOntologyTermsByPathway',
    },
  },
)
