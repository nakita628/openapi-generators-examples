import { Hono } from 'hono'
import {
  getPatientmanagementDiagnosesHandler,
  getPatientmanagementLookuptypesHandler,
  postPatientmanagementValidateHandler,
  getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdHandler,
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdHandler,
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesHandler,
} from '../routes'

export const patientmanagementHandler = new Hono()
  .get(
    '/patientmanagement/diagnoses',
    getPatientmanagementDiagnosesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patientmanagement/lookuptypes',
    getPatientmanagementLookuptypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patientmanagement/validate',
    postPatientmanagementValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId/surgeries',
    postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
