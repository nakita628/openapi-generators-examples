import { Elysia, t } from 'elysia'
import { PatientModel } from './model'

export const patient = new Elysia().get('/patient/:userId/basic', ({ params }) => { throw new Error('Not implemented') }, {
  params: PatientModel.getBasicPatientDetailsParams,
  response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
  detail: {
    tags: ['patient-controller'],
    summary: 'Get Basic Patient Information',
    description:
      'Given a User ID, get basic patient information for a user from clinical data stored in FHIR',
    operationId: 'getBasicPatientDetails',
  },
})
