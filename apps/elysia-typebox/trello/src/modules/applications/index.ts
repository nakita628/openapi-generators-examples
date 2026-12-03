import { Elysia, t } from 'elysia'
import { ApplicationsModel } from './model'

export const applications = new Elysia().get('/applications/:key/compliance', ({ params }) => { throw new Error('Not implemented') }, {
  params: ApplicationsModel.applicationsKeyComplianceParams,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: "Get Application's compliance data",
    operationId: 'applications-key-compliance',
  },
})
