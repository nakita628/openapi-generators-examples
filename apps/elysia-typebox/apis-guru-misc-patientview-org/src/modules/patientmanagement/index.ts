import { Elysia, t } from 'elysia'
import {
  CategorySchema,
  CodeSchema,
  CodeCategorySchema,
  CodeExternalStandardSchema,
  ContactPointSchema,
  ContactPointTypeSchema,
  ExternalStandardSchema,
  FeatureSchema,
  FhirConditionSchema,
  FhirContactSchema,
  FhirEncounterSchema,
  FhirIdentifierSchema,
  FhirObservationSchema,
  FhirPatientSchema,
  FhirPractitionerSchema,
  FhirProcedureSchema,
  GroupSchema,
  GroupFeatureSchema,
  LinkSchema,
  LocationSchema,
  LookupSchema,
  LookupTypeSchema,
  PatientManagementSchema,
} from '../../components/schemas'
import { PatientmanagementModel } from './model'

export const patientmanagement = new Elysia()
  .model({
    Category: CategorySchema,
    Code: CodeSchema,
    CodeCategory: CodeCategorySchema,
    CodeExternalStandard: CodeExternalStandardSchema,
    ContactPoint: ContactPointSchema,
    ContactPointType: ContactPointTypeSchema,
    ExternalStandard: ExternalStandardSchema,
    Feature: FeatureSchema,
    FhirCondition: FhirConditionSchema,
    FhirContact: FhirContactSchema,
    FhirEncounter: FhirEncounterSchema,
    FhirIdentifier: FhirIdentifierSchema,
    FhirObservation: FhirObservationSchema,
    FhirPatient: FhirPatientSchema,
    FhirPractitioner: FhirPractitionerSchema,
    FhirProcedure: FhirProcedureSchema,
    Group: GroupSchema,
    GroupFeature: GroupFeatureSchema,
    Link: LinkSchema,
    Location: LocationSchema,
    Lookup: LookupSchema,
    LookupType: LookupTypeSchema,
    PatientManagement: PatientManagementSchema,
  })
  .get('/patientmanagement/diagnoses', () => { throw new Error('Not implemented') }, {
    response: {
      200: PatientmanagementModel.getPatientManagementDiagnosesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementDiagnoses',
      description: 'getPatientManagementDiagnoses',
      operationId: 'getPatientManagementDiagnoses',
    },
  })
  .get('/patientmanagement/lookuptypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: PatientmanagementModel.getPatientManagementLookupTypesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementLookupTypes',
      description: 'getPatientManagementLookupTypes',
      operationId: 'getPatientManagementLookupTypes',
    },
  })
  .post('/patientmanagement/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PatientManagement',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['patient-management-controller'],
      summary: 'validatePatientManagement',
      description: 'validatePatientManagement',
      operationId: 'validatePatientManagement',
    },
  })
  .get('/patientmanagement/:userId/group/:groupId/identifier/:identifierId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientmanagementModel.getPatientManagementParams,
    response: { 200: 'PatientManagement', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['patient-management-controller'],
      summary: 'getPatientManagement',
      description: 'getPatientManagement',
      operationId: 'getPatientManagement',
    },
  })
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PatientmanagementModel.savePatientManagementParams,
      body: 'PatientManagement',
      response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['patient-management-controller'],
        summary: 'savePatientManagement',
        description: 'savePatientManagement',
        operationId: 'savePatientManagement',
      },
    },
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId/surgeries',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PatientmanagementModel.savePatientManagementSurgeriesParams,
      body: 'PatientManagement',
      response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['patient-management-controller'],
        summary: 'savePatientManagementSurgeries',
        description: 'savePatientManagementSurgeries',
        operationId: 'savePatientManagementSurgeries',
      },
    },
  )
