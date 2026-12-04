import { Elysia, t } from 'elysia'
import {
  AppointmentSchema,
  AppointmentProfileSchema,
  AppointmentTemplateSchema,
  BillingLineItemSchema,
  BillingProfileSchema,
  CarePlanSchema,
  CareTeamMemberSchema,
  CashPaymentSchema,
  CashPaymentLogSchema,
  ClaimBillingNotesSchema,
  ClinicalNoteSchema,
  ConsentFormSchema,
  CoverageSchema,
  CustomAppointmentFieldTypeSchema,
  CustomInsurancePlanNameSchema,
  CustomPatientFieldTypeSchema,
  CustomVitalTypeSchema,
  DoctorSchema,
  DoctorFeeScheduleSchema,
  DoctorMessageSchema,
  EOBObjectSchema,
  ImplantableDeviceSchema,
  InsuranceSchema,
  InventoryCategorySchema,
  InventoryVaccineSchema,
  LabOrderSchema,
  LabOrderDocumentSchema,
  LabResultSchema,
  LabTestSchema,
  LabVendorLocationSchema,
  LineItemTransactionSchema,
  OfficeSchema,
  PatientSchema,
  PatientAllergySchema,
  PatientAmendmentSchema,
  PatientCommunicationSchema,
  PatientDrugSchema,
  PatientFlagTypeSchema,
  PatientInterventionSchema,
  PatientLabResultSetSchema,
  PatientMessageSchema,
  PatientPhysicalExamSchema,
  PatientProblemSchema,
  PatientRiskAssessmentSchema,
  PatientVaccineRecordSchema,
  PhoneCallLogSchema,
  PrescriptionMessageSchema,
  ReminderProfileSchema,
  ScannedClinicalDocumentSchema,
  SoapNoteCustomReportSchema,
  SoapNoteLineItemFieldTypeSchema,
  SoapNoteLineItemFieldValueSchema,
  TaskSchema,
  TaskCategorySchema,
  TaskNoteSchema,
  TaskStatusSchema,
  TaskTemplateSchema,
  UserProfileSchema,
  UserProfilesGroupSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Appointment: AppointmentSchema,
    AppointmentProfile: AppointmentProfileSchema,
    AppointmentTemplate: AppointmentTemplateSchema,
    BillingLineItem: BillingLineItemSchema,
    BillingProfile: BillingProfileSchema,
    CarePlan: CarePlanSchema,
    CareTeamMember: CareTeamMemberSchema,
    CashPayment: CashPaymentSchema,
    CashPaymentLog: CashPaymentLogSchema,
    ClaimBillingNotes: ClaimBillingNotesSchema,
    ClinicalNote: ClinicalNoteSchema,
    ConsentForm: ConsentFormSchema,
    Coverage: CoverageSchema,
    CustomAppointmentFieldType: CustomAppointmentFieldTypeSchema,
    CustomInsurancePlanName: CustomInsurancePlanNameSchema,
    CustomPatientFieldType: CustomPatientFieldTypeSchema,
    CustomVitalType: CustomVitalTypeSchema,
    Doctor: DoctorSchema,
    DoctorFeeSchedule: DoctorFeeScheduleSchema,
    DoctorMessage: DoctorMessageSchema,
    EOBObject: EOBObjectSchema,
    ImplantableDevice: ImplantableDeviceSchema,
    Insurance: InsuranceSchema,
    InventoryCategory: InventoryCategorySchema,
    InventoryVaccine: InventoryVaccineSchema,
    LabOrder: LabOrderSchema,
    LabOrderDocument: LabOrderDocumentSchema,
    LabResult: LabResultSchema,
    LabTest: LabTestSchema,
    LabVendorLocation: LabVendorLocationSchema,
    LineItemTransaction: LineItemTransactionSchema,
    Office: OfficeSchema,
    Patient: PatientSchema,
    PatientAllergy: PatientAllergySchema,
    PatientAmendment: PatientAmendmentSchema,
    PatientCommunication: PatientCommunicationSchema,
    PatientDrug: PatientDrugSchema,
    PatientFlagType: PatientFlagTypeSchema,
    PatientIntervention: PatientInterventionSchema,
    PatientLabResultSet: PatientLabResultSetSchema,
    PatientMessage: PatientMessageSchema,
    PatientPhysicalExam: PatientPhysicalExamSchema,
    PatientProblem: PatientProblemSchema,
    PatientRiskAssessment: PatientRiskAssessmentSchema,
    PatientVaccineRecord: PatientVaccineRecordSchema,
    PhoneCallLog: PhoneCallLogSchema,
    PrescriptionMessage: PrescriptionMessageSchema,
    ReminderProfile: ReminderProfileSchema,
    ScannedClinicalDocument: ScannedClinicalDocumentSchema,
    SoapNoteCustomReport: SoapNoteCustomReportSchema,
    SoapNoteLineItemFieldType: SoapNoteLineItemFieldTypeSchema,
    SoapNoteLineItemFieldValue: SoapNoteLineItemFieldValueSchema,
    Task: TaskSchema,
    TaskCategory: TaskCategorySchema,
    TaskNote: TaskNoteSchema,
    TaskStatus: TaskStatusSchema,
    TaskTemplate: TaskTemplateSchema,
    UserProfile: UserProfileSchema,
    UserProfilesGroup: UserProfilesGroupSchema,
  })
  .get('/api/allergies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.allergies_listQuery,
    response: {
      200: ApiModel.allergies_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient allergies',
      operationId: 'allergies_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/allergies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.allergies_createQuery,
    response: {
      201: 'PatientAllergy',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient allergy',
      operationId: 'allergies_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/allergies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.allergies_readParams,
    query: ApiModel.allergies_readQuery,
    response: {
      200: 'PatientAllergy',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient allergy',
      operationId: 'allergies_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/allergies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.allergies_updateParams,
    query: ApiModel.allergies_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient allergy',
      operationId: 'allergies_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/allergies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.allergies_partial_updateParams,
    query: ApiModel.allergies_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient allergy',
      operationId: 'allergies_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/amendments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.amendments_listQuery,
    response: {
      200: ApiModel.amendments_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Retrieve or search patient amendments. You can only interact with amendments created by your API application',
      operationId: 'amendments_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/amendments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.amendments_createQuery,
    response: {
      201: 'PatientAmendment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: "Create patient amendments to a patient's clinical records",
      operationId: 'amendments_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/amendments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.amendments_readParams,
    query: ApiModel.amendments_readQuery,
    response: {
      200: 'PatientAmendment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Retrieve an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/amendments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.amendments_updateParams,
    query: ApiModel.amendments_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Update an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .delete('/api/amendments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.amendments_deleteParams,
    query: ApiModel.amendments_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Delete an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_delete',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/amendments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.amendments_partial_updateParams,
    query: ApiModel.amendments_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Update an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/appointment_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.appointment_profiles_listQuery,
    response: {
      200: ApiModel.appointment_profiles_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: "Retrieve or search appointment profiles for a doctor's calendar",
      operationId: 'appointment_profiles_list',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .post('/api/appointment_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.appointment_profiles_createQuery,
    response: {
      201: 'AppointmentProfile',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: "Create appointment profiles for a doctor's calendar",
      operationId: 'appointment_profiles_create',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/appointment_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_profiles_readParams,
    query: ApiModel.appointment_profiles_readQuery,
    response: {
      200: 'AppointmentProfile',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing appointment profile',
      operationId: 'appointment_profiles_read',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .put('/api/appointment_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_profiles_updateParams,
    query: ApiModel.appointment_profiles_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment profile',
      operationId: 'appointment_profiles_update',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .delete('/api/appointment_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_profiles_deleteParams,
    query: ApiModel.appointment_profiles_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing appointment profile',
      operationId: 'appointment_profiles_delete',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .patch('/api/appointment_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_profiles_partial_updateParams,
    query: ApiModel.appointment_profiles_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment profile',
      operationId: 'appointment_profiles_partial_update',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/appointment_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.appointment_templates_listQuery,
    response: {
      200: ApiModel.appointment_templates_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: "Retrieve or search appointment templates for a doctor's calendar",
      operationId: 'appointment_templates_list',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .post('/api/appointment_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.appointment_templates_createQuery,
    response: {
      201: 'AppointmentTemplate',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: "Create appointment templates for a doctor's calendar",
      operationId: 'appointment_templates_create',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/appointment_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_templates_readParams,
    query: ApiModel.appointment_templates_readQuery,
    response: {
      200: 'AppointmentTemplate',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing appointment template',
      operationId: 'appointment_templates_read',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .put('/api/appointment_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_templates_updateParams,
    query: ApiModel.appointment_templates_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment template',
      operationId: 'appointment_templates_update',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .delete('/api/appointment_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_templates_deleteParams,
    query: ApiModel.appointment_templates_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing appointment template',
      operationId: 'appointment_templates_delete',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .patch('/api/appointment_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointment_templates_partial_updateParams,
    query: ApiModel.appointment_templates_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment template',
      operationId: 'appointment_templates_partial_update',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/appointments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.appointments_listQuery,
    response: {
      200: ApiModel.appointments_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Retrieve or search appointment or breaks.\n<b>Note:</b> Either `since`, `date` or `date_range` parameter must be specified.\n            ',
      operationId: 'appointments_list',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
    },
  })
  .post('/api/appointments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.appointments_createQuery,
    response: {
      201: 'Appointment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: "Create a new appointment or break on doctor's calendar",
      operationId: 'appointments_create',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
    },
  })
  .get('/api/appointments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointments_readParams,
    query: ApiModel.appointments_readQuery,
    response: {
      200: 'Appointment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing appointment or break',
      operationId: 'appointments_read',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
    },
  })
  .put('/api/appointments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointments_updateParams,
    query: ApiModel.appointments_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment or break',
      operationId: 'appointments_update',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
    },
  })
  .delete('/api/appointments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointments_deleteParams,
    query: ApiModel.appointments_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing appointment or break',
      operationId: 'appointments_delete',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
    },
  })
  .patch('/api/appointments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.appointments_partial_updateParams,
    query: ApiModel.appointments_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment or break',
      operationId: 'appointments_partial_update',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
    },
  })
  .get('/api/billing_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.billing_profiles_listQuery,
    response: {
      200: ApiModel.billing_profiles_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search billing profiles',
      operationId: 'billing_profiles_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/billing_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.billing_profiles_readParams,
    query: ApiModel.billing_profiles_readQuery,
    response: {
      200: 'BillingProfile',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing billing profiles',
      operationId: 'billing_profiles_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/care_plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.care_plans_listQuery,
    response: {
      200: ApiModel.care_plans_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search care plans',
      operationId: 'care_plans_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/care_plans/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.care_plans_readParams,
    query: ApiModel.care_plans_readQuery,
    response: {
      200: 'CarePlan',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing care plan',
      operationId: 'care_plans_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/care_team_members', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.care_team_members_listQuery,
    response: {
      200: ApiModel.care_team_members_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'care_team_members_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/care_team_members/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.care_team_members_readParams,
    query: ApiModel.care_team_members_readQuery,
    response: {
      200: 'CareTeamMember',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'care_team_members_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/claim_billing_notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.claim_billing_notes_listQuery,
    response: {
      200: ApiModel.claim_billing_notes_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search billing notes',
      operationId: 'claim_billing_notes_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .post('/api/claim_billing_notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.claim_billing_notes_createQuery,
    response: {
      201: 'ClaimBillingNotes',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create a new billing note',
      operationId: 'claim_billing_notes_create',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/claim_billing_notes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.claim_billing_notes_readParams,
    query: ApiModel.claim_billing_notes_readQuery,
    response: {
      200: 'ClaimBillingNotes',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing billing note',
      operationId: 'claim_billing_notes_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/clinical_note_field_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.clinical_note_field_types_listQuery,
    response: {
      200: ApiModel.clinical_note_field_types_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search clinical note field types',
      operationId: 'clinical_note_field_types_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_note_field_types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clinical_note_field_types_readParams,
    query: ApiModel.clinical_note_field_types_readQuery,
    response: {
      200: 'SoapNoteLineItemFieldType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing clinial note field type',
      operationId: 'clinical_note_field_types_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_note_field_values', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.clinical_note_field_values_listQuery,
    response: {
      200: ApiModel.clinical_note_field_values_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search clinical note field values',
      operationId: 'clinical_note_field_values_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/clinical_note_field_values', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.clinical_note_field_values_createQuery,
    response: {
      201: 'SoapNoteLineItemFieldValue',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create clinical note field value',
      operationId: 'clinical_note_field_values_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_note_field_values/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clinical_note_field_values_readParams,
    query: ApiModel.clinical_note_field_values_readQuery,
    response: {
      200: 'SoapNoteLineItemFieldValue',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing clinical note field value',
      operationId: 'clinical_note_field_values_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/clinical_note_field_values/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clinical_note_field_values_updateParams,
    query: ApiModel.clinical_note_field_values_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing clinical note field value',
      operationId: 'clinical_note_field_values_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/clinical_note_field_values/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clinical_note_field_values_partial_updateParams,
    query: ApiModel.clinical_note_field_values_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing clinical note field value',
      operationId: 'clinical_note_field_values_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_note_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.clinical_note_templates_listQuery,
    response: {
      200: ApiModel.clinical_note_templates_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search clinical note templates',
      operationId: 'clinical_note_templates_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_note_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clinical_note_templates_readParams,
    query: ApiModel.clinical_note_templates_readQuery,
    response: {
      200: 'SoapNoteCustomReport',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing clinical note tempalte',
      operationId: 'clinical_note_templates_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.clinical_notes_listQuery,
    response: {
      200: ApiModel.clinical_notes_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'clinical_notes_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/clinical_notes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clinical_notes_readParams,
    query: ApiModel.clinical_notes_readQuery,
    response: {
      200: 'ClinicalNote',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'clinical_notes_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/comm_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.comm_logs_listQuery,
    response: {
      200: ApiModel.comm_logs_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search communicatioin (phone call) logs',
      operationId: 'comm_logs_list',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .post('/api/comm_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.comm_logs_createQuery,
    response: {
      201: 'PhoneCallLog',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Create communication (phone call) logs',
      operationId: 'comm_logs_create',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .get('/api/comm_logs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.comm_logs_readParams,
    query: ApiModel.comm_logs_readQuery,
    response: {
      200: 'PhoneCallLog',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing communication (phone call) logs',
      operationId: 'comm_logs_read',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .put('/api/comm_logs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.comm_logs_updateParams,
    query: ApiModel.comm_logs_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Update an existing communication (phone call) logs',
      operationId: 'comm_logs_update',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .patch('/api/comm_logs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.comm_logs_partial_updateParams,
    query: ApiModel.comm_logs_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Update an existing communication (phone call) logs',
      operationId: 'comm_logs_partial_update',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .get('/api/consent_forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.consent_forms_listQuery,
    response: {
      200: ApiModel.consent_forms_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient consent forms',
      operationId: 'consent_forms_list',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .post('/api/consent_forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.consent_forms_createQuery,
    response: {
      201: 'ConsentForm',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create a patient consent form',
      operationId: 'consent_forms_create',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/consent_forms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consent_forms_readParams,
    query: ApiModel.consent_forms_readQuery,
    response: {
      200: 'ConsentForm',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient consent form',
      operationId: 'consent_forms_read',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .put('/api/consent_forms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consent_forms_updateParams,
    query: ApiModel.consent_forms_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient consent form',
      operationId: 'consent_forms_update',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .patch('/api/consent_forms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consent_forms_partial_updateParams,
    query: ApiModel.consent_forms_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient consent form',
      operationId: 'consent_forms_partial_update',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .post('/api/consent_forms/:id/apply_to_appointment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consent_forms_apply_to_appointmentParams,
    query: ApiModel.consent_forms_apply_to_appointmentQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Assign (apply) a consent form to appointment',
      operationId: 'consent_forms_apply_to_appointment',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .post('/api/consent_forms/:id/unapply_from_appointment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consent_forms_unapply_from_appointmentParams,
    query: ApiModel.consent_forms_unapply_from_appointmentQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Unassign (unapply) a consent form from appointment',
      operationId: 'consent_forms_unapply_from_appointment',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/custom_appointment_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.custom_appointment_fields_listQuery,
    response: {
      200: ApiModel.custom_appointment_fields_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search custom appointment fields',
      operationId: 'custom_appointment_fields_list',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .post('/api/custom_appointment_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.custom_appointment_fields_createQuery,
    response: {
      201: 'CustomAppointmentFieldType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create custom appointment fields',
      operationId: 'custom_appointment_fields_create',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/custom_appointment_fields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_appointment_fields_readParams,
    query: ApiModel.custom_appointment_fields_readQuery,
    response: {
      200: 'CustomAppointmentFieldType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing custom appointment field',
      operationId: 'custom_appointment_fields_read',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .put('/api/custom_appointment_fields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_appointment_fields_updateParams,
    query: ApiModel.custom_appointment_fields_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing custom appointment field',
      operationId: 'custom_appointment_fields_update',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .patch('/api/custom_appointment_fields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_appointment_fields_partial_updateParams,
    query: ApiModel.custom_appointment_fields_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing custom appointment field',
      operationId: 'custom_appointment_fields_partial_update',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/custom_demographics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.custom_demographics_listQuery,
    response: {
      200: ApiModel.custom_demographics_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search custom demographics fields',
      operationId: 'custom_demographics_list',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .post('/api/custom_demographics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.custom_demographics_createQuery,
    response: {
      201: 'CustomPatientFieldType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create custom demographics fields',
      operationId: 'custom_demographics_create',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/custom_demographics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_demographics_readParams,
    query: ApiModel.custom_demographics_readQuery,
    response: {
      200: 'CustomPatientFieldType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing custom demographics field',
      operationId: 'custom_demographics_read',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .put('/api/custom_demographics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_demographics_updateParams,
    query: ApiModel.custom_demographics_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing custom demographics field',
      operationId: 'custom_demographics_update',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .patch('/api/custom_demographics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_demographics_partial_updateParams,
    query: ApiModel.custom_demographics_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing custom demographics field',
      operationId: 'custom_demographics_partial_update',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/custom_insurance_plan_names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.custom_insurance_plan_names_listQuery,
    response: {
      200: ApiModel.custom_insurance_plan_names_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search custom insurance plan names',
      operationId: 'custom_insurance_plan_names_list',
      security: [{ drchrono_oauth2: ['settings:read', 'settings:write'] }],
    },
  })
  .get('/api/custom_insurance_plan_names/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_insurance_plan_names_readParams,
    query: ApiModel.custom_insurance_plan_names_readQuery,
    response: {
      200: 'CustomInsurancePlanName',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing custom insurance plan name',
      operationId: 'custom_insurance_plan_names_read',
      security: [{ drchrono_oauth2: ['settings:read', 'settings:write'] }],
    },
  })
  .get('/api/custom_vitals', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.custom_vitals_listQuery,
    response: {
      200: ApiModel.custom_vitals_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search custom vital types',
      operationId: 'custom_vitals_list',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/custom_vitals/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.custom_vitals_readParams,
    query: ApiModel.custom_vitals_readQuery,
    response: {
      200: 'CustomVitalType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing custom vital type',
      operationId: 'custom_vitals_read',
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/doctors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.doctors_listQuery,
    response: {
      200: ApiModel.doctors_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administrative'],
      description: 'Retrieve or search doctors within practice group',
      operationId: 'doctors_list',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .get('/api/doctors/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.doctors_readParams,
    query: ApiModel.doctors_readQuery,
    response: {
      200: 'Doctor',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administrative'],
      description: 'Retrieve an existing dcotor',
      operationId: 'doctors_read',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .get('/api/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.documents_listQuery,
    response: {
      200: ApiModel.documents_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search documents',
      operationId: 'documents_list',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .post('/api/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.documents_createQuery,
    response: {
      201: 'ScannedClinicalDocument',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create documents',
      operationId: 'documents_create',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.documents_readParams,
    query: ApiModel.documents_readQuery,
    response: {
      200: 'ScannedClinicalDocument',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing appointment template',
      operationId: 'documents_read',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .put('/api/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.documents_updateParams,
    query: ApiModel.documents_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment template',
      operationId: 'documents_update',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .delete('/api/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.documents_deleteParams,
    query: ApiModel.documents_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing appointment template',
      operationId: 'documents_delete',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .patch('/api/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.documents_partial_updateParams,
    query: ApiModel.documents_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing appointment template',
      operationId: 'documents_partial_update',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/eligibility_checks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.eligibility_checks_listQuery,
    response: {
      200: ApiModel.eligibility_checks_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search past eligibility checks for patient',
      operationId: 'eligibility_checks_list',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .get('/api/eligibility_checks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.eligibility_checks_readParams,
    query: ApiModel.eligibility_checks_readQuery,
    response: {
      200: 'Coverage',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing past eligibility check',
      operationId: 'eligibility_checks_read',
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .get('/api/eobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.eobs_listQuery,
    response: {
      200: ApiModel.eobs_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search EOB objects',
      operationId: 'eobs_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .post('/api/eobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.eobs_createQuery,
    response: {
      201: 'EOBObject',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create EOB object',
      operationId: 'eobs_create',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/eobs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.eobs_readParams,
    query: ApiModel.eobs_readQuery,
    response: {
      200: 'EOBObject',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing EOB object',
      operationId: 'eobs_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/fee_schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.fee_schedules_listQuery,
    response: {
      200: ApiModel.fee_schedules_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'fee_schedules_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/fee_schedules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.fee_schedules_readParams,
    query: ApiModel.fee_schedules_readQuery,
    response: {
      200: 'DoctorFeeSchedule',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'fee_schedules_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/implantable_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.implantable_devices_listQuery,
    response: {
      200: ApiModel.implantable_devices_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search implantable devices',
      operationId: 'implantable_devices_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/implantable_devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.implantable_devices_readParams,
    query: ApiModel.implantable_devices_readQuery,
    response: {
      200: 'ImplantableDevice',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing implantable device',
      operationId: 'implantable_devices_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/insurances', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.insurances_listQuery,
    response: {
      200: ApiModel.insurances_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'insurances_list',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .get('/api/insurances/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.insurances_readParams,
    query: ApiModel.insurances_readQuery,
    response: {
      200: 'Insurance',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'insurances_read',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .get('/api/inventory_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.inventory_categories_listQuery,
    response: {
      200: ApiModel.inventory_categories_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search inventory categories',
      operationId: 'inventory_categories_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/inventory_categories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inventory_categories_readParams,
    query: ApiModel.inventory_categories_readQuery,
    response: {
      200: 'InventoryCategory',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing inventory category',
      operationId: 'inventory_categories_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/inventory_vaccines', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.inventory_vaccines_listQuery,
    response: {
      200: ApiModel.inventory_vaccines_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search vaccine inventories',
      operationId: 'inventory_vaccines_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/inventory_vaccines', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.inventory_vaccines_createQuery,
    response: {
      201: 'InventoryVaccine',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Create vaccine inventory',
      operationId: 'inventory_vaccines_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/inventory_vaccines/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inventory_vaccines_readParams,
    query: ApiModel.inventory_vaccines_readQuery,
    response: {
      200: 'InventoryVaccine',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing vaccine inventory',
      operationId: 'inventory_vaccines_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/lab_documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_documents_listQuery,
    response: {
      200: ApiModel.lab_documents_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search lab order documents',
      operationId: 'lab_documents_list',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .post('/api/lab_documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_documents_createQuery,
    response: {
      201: 'LabOrderDocument',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Create lab order documents. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_documents_create',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_documents_readParams,
    query: ApiModel.lab_documents_readQuery,
    response: {
      200: 'LabOrderDocument',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing lab order document',
      operationId: 'lab_documents_read',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .put('/api/lab_documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_documents_updateParams,
    query: ApiModel.lab_documents_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab order document',
      operationId: 'lab_documents_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .delete('/api/lab_documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_documents_deleteParams,
    query: ApiModel.lab_documents_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing lab order document',
      operationId: 'lab_documents_delete',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .patch('/api/lab_documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_documents_partial_updateParams,
    query: ApiModel.lab_documents_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab order document',
      operationId: 'lab_documents_partial_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_orders_listQuery,
    response: {
      200: ApiModel.lab_orders_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search lab orders',
      operationId: 'lab_orders_list',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .post('/api/lab_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_orders_createQuery,
    response: {
      201: 'LabOrder',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Create lab orders. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_orders_create',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_orders_readParams,
    query: ApiModel.lab_orders_readQuery,
    response: {
      200: 'LabOrder',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing lab order',
      operationId: 'lab_orders_read',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .put('/api/lab_orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_orders_updateParams,
    query: ApiModel.lab_orders_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab order',
      operationId: 'lab_orders_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .delete('/api/lab_orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_orders_deleteParams,
    query: ApiModel.lab_orders_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing lab order',
      operationId: 'lab_orders_delete',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .patch('/api/lab_orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_orders_partial_updateParams,
    query: ApiModel.lab_orders_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab order',
      operationId: 'lab_orders_partial_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_orders_summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_orders_summary_listQuery,
    response: {
      200: ApiModel.lab_orders_summary_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'lab_orders_summary_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/lab_orders_summary/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_orders_summary_readParams,
    query: ApiModel.lab_orders_summary_readQuery,
    response: {
      200: 'LabOrder',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'lab_orders_summary_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/lab_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_results_listQuery,
    response: {
      200: ApiModel.lab_results_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search lab results',
      operationId: 'lab_results_list',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .post('/api/lab_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_results_createQuery,
    response: {
      201: 'LabResult',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Create lab results. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_results_create',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_results_readParams,
    query: ApiModel.lab_results_readQuery,
    response: {
      200: 'LabResult',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing lab result',
      operationId: 'lab_results_read',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .put('/api/lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_results_updateParams,
    query: ApiModel.lab_results_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab result',
      operationId: 'lab_results_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .delete('/api/lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_results_deleteParams,
    query: ApiModel.lab_results_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing lab result',
      operationId: 'lab_results_delete',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .patch('/api/lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_results_partial_updateParams,
    query: ApiModel.lab_results_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab result',
      operationId: 'lab_results_partial_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_tests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_tests_listQuery,
    response: {
      200: ApiModel.lab_tests_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search lab tests',
      operationId: 'lab_tests_list',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .post('/api/lab_tests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lab_tests_createQuery,
    response: {
      201: 'LabTest',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Create lab tests. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_tests_create',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/lab_tests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_tests_readParams,
    query: ApiModel.lab_tests_readQuery,
    response: {
      200: 'LabTest',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing lab test',
      operationId: 'lab_tests_read',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .put('/api/lab_tests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_tests_updateParams,
    query: ApiModel.lab_tests_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab test',
      operationId: 'lab_tests_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .delete('/api/lab_tests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_tests_deleteParams,
    query: ApiModel.lab_tests_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing lab test',
      operationId: 'lab_tests_delete',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .patch('/api/lab_tests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lab_tests_partial_updateParams,
    query: ApiModel.lab_tests_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing lab test',
      operationId: 'lab_tests_partial_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/line_items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.line_items_listQuery,
    response: {
      200: ApiModel.line_items_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search billing line items',
      operationId: 'line_items_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .post('/api/line_items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.line_items_createQuery,
    response: {
      201: 'BillingLineItem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Create billing line item for appointments',
      operationId: 'line_items_create',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/line_items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.line_items_readParams,
    query: ApiModel.line_items_readQuery,
    response: {
      200: 'BillingLineItem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing billing line item',
      operationId: 'line_items_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .put('/api/line_items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.line_items_updateParams,
    query: ApiModel.line_items_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      operationId: 'line_items_update',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .delete('/api/line_items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.line_items_deleteParams,
    query: ApiModel.line_items_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      operationId: 'line_items_delete',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .patch('/api/line_items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.line_items_partial_updateParams,
    query: ApiModel.line_items_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      operationId: 'line_items_partial_update',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/medications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.medications_listQuery,
    response: {
      200: ApiModel.medications_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient medications',
      operationId: 'medications_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/medications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.medications_createQuery,
    response: {
      201: 'PatientDrug',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient medications',
      operationId: 'medications_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/medications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.medications_readParams,
    query: ApiModel.medications_readQuery,
    response: {
      200: 'PatientDrug',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient medications',
      operationId: 'medications_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/medications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.medications_updateParams,
    query: ApiModel.medications_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient medications',
      operationId: 'medications_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/medications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.medications_partial_updateParams,
    query: ApiModel.medications_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient medications',
      operationId: 'medications_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/medications/:id/append_to_pharmacy_note', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.medications_append_to_pharmacy_noteParams,
    query: ApiModel.medications_append_to_pharmacy_noteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Append a message to the "pharmacy_note" section of the prescription, in a new paragraph',
      operationId: 'medications_append_to_pharmacy_note',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.messages_listQuery,
    response: {
      200: ApiModel.messages_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: "Retrieve or search messages in doctor's message center",
      operationId: 'messages_list',
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
    },
  })
  .post('/api/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.messages_createQuery,
    response: {
      201: 'DoctorMessage',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: "Create messages in doctor's message center",
      operationId: 'messages_create',
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
    },
  })
  .get('/api/messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.messages_readParams,
    query: ApiModel.messages_readQuery,
    response: {
      200: 'DoctorMessage',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: "Retrieve an existing message in doctor's message center",
      operationId: 'messages_read',
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
    },
  })
  .put('/api/messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.messages_updateParams,
    query: ApiModel.messages_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: "Update an existing message in doctor's message center",
      operationId: 'messages_update',
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
    },
  })
  .delete('/api/messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.messages_deleteParams,
    query: ApiModel.messages_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: "Delete an existing message in doctor's message center",
      operationId: 'messages_delete',
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
    },
  })
  .patch('/api/messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.messages_partial_updateParams,
    query: ApiModel.messages_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: "Update an existing message in doctor's message center",
      operationId: 'messages_partial_update',
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
    },
  })
  .get('/api/offices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.offices_listQuery,
    response: {
      200: ApiModel.offices_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search offices',
      operationId: 'offices_list',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .get('/api/offices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.offices_readParams,
    query: ApiModel.offices_readQuery,
    response: {
      200: 'Office',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing office',
      operationId: 'offices_read',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .put('/api/offices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.offices_updateParams,
    query: ApiModel.offices_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing office',
      operationId: 'offices_update',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .patch('/api/offices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.offices_partial_updateParams,
    query: ApiModel.offices_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing office',
      operationId: 'offices_partial_update',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .post('/api/offices/:id/add_exam_room', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.offices_add_exam_roomParams,
    query: ApiModel.offices_add_exam_roomQuery,
    response: {
      201: 'Office',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Add an exam room to the office',
      operationId: 'offices_add_exam_room',
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
    },
  })
  .get('/api/patient_communications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_communications_listQuery,
    response: {
      200: ApiModel.patient_communications_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient communications for CQM',
      operationId: 'patient_communications_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/patient_communications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_communications_createQuery,
    response: {
      201: 'PatientCommunication',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient communication for CQM',
      operationId: 'patient_communications_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_communications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_communications_readParams,
    query: ApiModel.patient_communications_readQuery,
    response: {
      200: 'PatientCommunication',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient communication for CQM',
      operationId: 'patient_communications_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/patient_communications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_communications_updateParams,
    query: ApiModel.patient_communications_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient communication for CQM',
      operationId: 'patient_communications_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/patient_communications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_communications_partial_updateParams,
    query: ApiModel.patient_communications_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient communication for CQM',
      operationId: 'patient_communications_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_flag_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_flag_types_listQuery,
    response: {
      200: ApiModel.patient_flag_types_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient flag types',
      operationId: 'patient_flag_types_list',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .post('/api/patient_flag_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_flag_types_createQuery,
    response: {
      201: 'PatientFlagType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient flag types',
      operationId: 'patient_flag_types_create',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/patient_flag_types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_flag_types_readParams,
    query: ApiModel.patient_flag_types_readQuery,
    response: {
      200: 'PatientFlagType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient flag type',
      operationId: 'patient_flag_types_read',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .put('/api/patient_flag_types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_flag_types_updateParams,
    query: ApiModel.patient_flag_types_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient flag type',
      operationId: 'patient_flag_types_update',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .patch('/api/patient_flag_types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_flag_types_partial_updateParams,
    query: ApiModel.patient_flag_types_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient flag type',
      operationId: 'patient_flag_types_partial_update',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
    },
  })
  .get('/api/patient_interventions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_interventions_listQuery,
    response: {
      200: ApiModel.patient_interventions_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient interventions for CQM',
      operationId: 'patient_interventions_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/patient_interventions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_interventions_createQuery,
    response: {
      201: 'PatientIntervention',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient intervention for CQM',
      operationId: 'patient_interventions_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_interventions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_interventions_readParams,
    query: ApiModel.patient_interventions_readQuery,
    response: {
      200: 'PatientIntervention',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient intervention for CQM',
      operationId: 'patient_interventions_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/patient_interventions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_interventions_updateParams,
    query: ApiModel.patient_interventions_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient intervention for CQM',
      operationId: 'patient_interventions_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/patient_interventions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_interventions_partial_updateParams,
    query: ApiModel.patient_interventions_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient intervention for CQM',
      operationId: 'patient_interventions_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_lab_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_lab_results_listQuery,
    response: {
      200: ApiModel.patient_lab_results_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_lab_results_list',
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .post('/api/patient_lab_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_lab_results_createQuery,
    response: {
      201: 'PatientLabResultSet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_lab_results_create',
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .get('/api/patient_lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_lab_results_readParams,
    query: ApiModel.patient_lab_results_readQuery,
    response: {
      200: 'PatientLabResultSet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_lab_results_read',
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .put('/api/patient_lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_lab_results_updateParams,
    query: ApiModel.patient_lab_results_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_lab_results_update',
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .delete('/api/patient_lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_lab_results_deleteParams,
    query: ApiModel.patient_lab_results_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_lab_results_delete',
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .patch('/api/patient_lab_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_lab_results_partial_updateParams,
    query: ApiModel.patient_lab_results_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_lab_results_partial_update',
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
    },
  })
  .get('/api/patient_messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_messages_listQuery,
    response: {
      200: ApiModel.patient_messages_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_messages_list',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
    },
  })
  .post('/api/patient_messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_messages_createQuery,
    response: {
      201: 'PatientMessage',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_messages_create',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
    },
  })
  .get('/api/patient_messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_messages_readParams,
    query: ApiModel.patient_messages_readQuery,
    response: {
      200: 'PatientMessage',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_messages_read',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
    },
  })
  .put('/api/patient_messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_messages_updateParams,
    query: ApiModel.patient_messages_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_messages_update',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
    },
  })
  .patch('/api/patient_messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_messages_partial_updateParams,
    query: ApiModel.patient_messages_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_messages_partial_update',
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
    },
  })
  .get('/api/patient_payment_log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_payment_log_listQuery,
    response: {
      200: ApiModel.patient_payment_log_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search patient payment logs',
      operationId: 'patient_payment_log_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/patient_payment_log/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_payment_log_readParams,
    query: ApiModel.patient_payment_log_readQuery,
    response: {
      200: 'CashPaymentLog',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing patient payment log',
      operationId: 'patient_payment_log_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/patient_payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_payments_listQuery,
    response: {
      200: ApiModel.patient_payments_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search patient payments',
      operationId: 'patient_payments_list',
      security: [
        { drchrono_oauth2: ['billing:patient-payment:read', 'billing:patient-payment:write'] },
      ],
    },
  })
  .post('/api/patient_payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_payments_createQuery,
    response: {
      201: 'CashPayment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Create patient payment',
      operationId: 'patient_payments_create',
      security: [
        { drchrono_oauth2: ['billing:patient-payment:read', 'billing:patient-payment:write'] },
      ],
    },
  })
  .get('/api/patient_payments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_payments_readParams,
    query: ApiModel.patient_payments_readQuery,
    response: {
      200: 'CashPayment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing patient payment',
      operationId: 'patient_payments_read',
      security: [
        { drchrono_oauth2: ['billing:patient-payment:read', 'billing:patient-payment:write'] },
      ],
    },
  })
  .get('/api/patient_physical_exams', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_physical_exams_listQuery,
    response: {
      200: ApiModel.patient_physical_exams_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient physical exams for CQM',
      operationId: 'patient_physical_exams_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/patient_physical_exams', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_physical_exams_createQuery,
    response: {
      201: 'PatientPhysicalExam',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient physical exam for CQM',
      operationId: 'patient_physical_exams_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_physical_exams/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_physical_exams_readParams,
    query: ApiModel.patient_physical_exams_readQuery,
    response: {
      200: 'PatientPhysicalExam',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient physical exam for CQM',
      operationId: 'patient_physical_exams_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/patient_physical_exams/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_physical_exams_updateParams,
    query: ApiModel.patient_physical_exams_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient physical exam for CQM',
      operationId: 'patient_physical_exams_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/patient_physical_exams/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_physical_exams_partial_updateParams,
    query: ApiModel.patient_physical_exams_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient physical exam for CQM',
      operationId: 'patient_physical_exams_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_risk_assessments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_risk_assessments_listQuery,
    response: {
      200: ApiModel.patient_risk_assessments_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_risk_assessments_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/patient_risk_assessments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_risk_assessments_createQuery,
    response: {
      201: 'PatientRiskAssessment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_risk_assessments_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_risk_assessments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_risk_assessments_readParams,
    query: ApiModel.patient_risk_assessments_readQuery,
    response: {
      200: 'PatientRiskAssessment',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_risk_assessments_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/patient_risk_assessments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_risk_assessments_updateParams,
    query: ApiModel.patient_risk_assessments_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_risk_assessments_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/patient_risk_assessments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_risk_assessments_partial_updateParams,
    query: ApiModel.patient_risk_assessments_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patient_risk_assessments_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_vaccine_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_vaccine_records_listQuery,
    response: {
      200: ApiModel.patient_vaccine_records_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient vaccine records',
      operationId: 'patient_vaccine_records_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/patient_vaccine_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patient_vaccine_records_createQuery,
    response: {
      201: 'PatientVaccineRecord',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient vaccine records',
      operationId: 'patient_vaccine_records_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patient_vaccine_records/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_vaccine_records_readParams,
    query: ApiModel.patient_vaccine_records_readQuery,
    response: {
      200: 'PatientVaccineRecord',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient vaccine records',
      operationId: 'patient_vaccine_records_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/patient_vaccine_records/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_vaccine_records_updateParams,
    query: ApiModel.patient_vaccine_records_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient vaccine records',
      operationId: 'patient_vaccine_records_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/patient_vaccine_records/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patient_vaccine_records_partial_updateParams,
    query: ApiModel.patient_vaccine_records_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient vaccine records',
      operationId: 'patient_vaccine_records_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/patients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patients_listQuery,
    response: {
      200: ApiModel.patients_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patients',
      operationId: 'patients_list',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .post('/api/patients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patients_createQuery,
    response: {
      201: 'Patient',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient',
      operationId: 'patients_create',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/patients/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_readParams,
    query: ApiModel.patients_readQuery,
    response: {
      200: 'Patient',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient',
      operationId: 'patients_read',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .put('/api/patients/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_updateParams,
    query: ApiModel.patients_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient',
      operationId: 'patients_update',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .delete('/api/patients/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_deleteParams,
    query: ApiModel.patients_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing patient',
      operationId: 'patients_delete',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .patch('/api/patients/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_partial_updateParams,
    query: ApiModel.patients_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient',
      operationId: 'patients_partial_update',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/patients/:id/ccda', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_ccdaParams,
    query: ApiModel.patients_ccdaQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve patient CCDA',
      operationId: 'patients_ccda',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/patients/:id/onpatient_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_onpatient_access_readParams,
    query: ApiModel.patients_onpatient_access_readQuery,
    response: {
      200: 'Patient',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search existing onpatient access invites',
      operationId: 'patients_onpatient_access_read',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .post('/api/patients/:id/onpatient_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_onpatient_access_createParams,
    query: ApiModel.patients_onpatient_access_createQuery,
    response: {
      201: 'Patient',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Send new onpatient invite to patient',
      operationId: 'patients_onpatient_access_create',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .delete('/api/patients/:id/onpatient_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_onpatient_access_deleteParams,
    query: ApiModel.patients_onpatient_access_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Revoke sent onpatient invites',
      operationId: 'patients_onpatient_access_delete',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/patients/:id/qrda1', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_qrda1Params,
    query: ApiModel.patients_qrda1Query,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve patient QRDA1',
      operationId: 'patients_qrda1',
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
    },
  })
  .get('/api/patients_summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patients_summary_listQuery,
    response: {
      200: ApiModel.patients_summary_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patients_summary_list',
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
    },
  })
  .post('/api/patients_summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.patients_summary_createQuery,
    response: {
      201: 'Patient',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patients_summary_create',
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
    },
  })
  .get('/api/patients_summary/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_summary_readParams,
    query: ApiModel.patients_summary_readQuery,
    response: {
      200: 'Patient',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patients_summary_read',
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
    },
  })
  .put('/api/patients_summary/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_summary_updateParams,
    query: ApiModel.patients_summary_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patients_summary_update',
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
    },
  })
  .delete('/api/patients_summary/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_summary_deleteParams,
    query: ApiModel.patients_summary_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patients_summary_delete',
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
    },
  })
  .patch('/api/patients_summary/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patients_summary_partial_updateParams,
    query: ApiModel.patients_summary_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      operationId: 'patients_summary_partial_update',
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
    },
  })
  .get('/api/prescription_messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.prescription_messages_listQuery,
    response: {
      200: ApiModel.prescription_messages_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search prescription messages',
      operationId: 'prescription_messages_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/prescription_messages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.prescription_messages_readParams,
    query: ApiModel.prescription_messages_readQuery,
    response: {
      200: 'PrescriptionMessage',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing prescription message',
      operationId: 'prescription_messages_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/problems', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.problems_listQuery,
    response: {
      200: ApiModel.problems_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search patient problems',
      operationId: 'problems_list',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .post('/api/problems', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.problems_createQuery,
    response: {
      201: 'PatientProblem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create patient problems',
      operationId: 'problems_create',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/problems/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.problems_readParams,
    query: ApiModel.problems_readQuery,
    response: {
      200: 'PatientProblem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing patient problems',
      operationId: 'problems_read',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .put('/api/problems/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.problems_updateParams,
    query: ApiModel.problems_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient problems',
      operationId: 'problems_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .patch('/api/problems/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.problems_partial_updateParams,
    query: ApiModel.problems_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing patient problems',
      operationId: 'problems_partial_update',
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
    },
  })
  .get('/api/procedures', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.procedures_listQuery,
    response: {
      200: ApiModel.procedures_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      operationId: 'procedures_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/procedures/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.procedures_readParams,
    query: ApiModel.procedures_readQuery,
    response: {
      200: 'BillingLineItem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      operationId: 'procedures_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/reminder_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.reminder_profiles_listQuery,
    response: {
      200: ApiModel.reminder_profiles_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search reminder profiles',
      operationId: 'reminder_profiles_list',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .post('/api/reminder_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.reminder_profiles_createQuery,
    response: {
      201: 'ReminderProfile',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Create reminder profile',
      operationId: 'reminder_profiles_create',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .get('/api/reminder_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reminder_profiles_readParams,
    query: ApiModel.reminder_profiles_readQuery,
    response: {
      200: 'ReminderProfile',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing reminder profile',
      operationId: 'reminder_profiles_read',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .put('/api/reminder_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reminder_profiles_updateParams,
    query: ApiModel.reminder_profiles_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing reminder profile',
      operationId: 'reminder_profiles_update',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .delete('/api/reminder_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reminder_profiles_deleteParams,
    query: ApiModel.reminder_profiles_deleteQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing reminder profile',
      operationId: 'reminder_profiles_delete',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .patch('/api/reminder_profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reminder_profiles_partial_updateParams,
    query: ApiModel.reminder_profiles_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing reminder profile',
      operationId: 'reminder_profiles_partial_update',
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
    },
  })
  .get('/api/sublabs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.sublabs_listQuery,
    response: {
      200: ApiModel.sublabs_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve or search sub vendors',
      operationId: 'sublabs_list',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .post('/api/sublabs', () => { throw new Error('Not implemented') }, {
    response: {
      201: 'LabVendorLocation',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description:
        'Create sub-vendors\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'sublabs_create',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/sublabs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sublabs_readParams,
    response: {
      200: 'LabVendorLocation',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Retrieve an existing sub vendor',
      operationId: 'sublabs_read',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .put('/api/sublabs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sublabs_updateParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing sub vendor',
      operationId: 'sublabs_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .delete('/api/sublabs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sublabs_deleteParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Delete an existing sub vendor',
      operationId: 'sublabs_delete',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .patch('/api/sublabs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sublabs_partial_updateParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Clinical'],
      description: 'Update an existing sub vendor',
      operationId: 'sublabs_partial_update',
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
    },
  })
  .get('/api/task_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_categories_listQuery,
    response: {
      200: ApiModel.task_categories_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search task categories',
      operationId: 'task_categories_list',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .post('/api/task_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_categories_createQuery,
    response: {
      201: 'TaskCategory',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Create a task category',
      operationId: 'task_categories_create',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_categories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_categories_readParams,
    query: ApiModel.task_categories_readQuery,
    response: {
      200: 'TaskCategory',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task category',
      operationId: 'task_categories_read',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .put('/api/task_categories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_categories_updateParams,
    query: ApiModel.task_categories_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task category',
      operationId: 'task_categories_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .patch('/api/task_categories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_categories_partial_updateParams,
    query: ApiModel.task_categories_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task category',
      operationId: 'task_categories_partial_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_notes_listQuery,
    response: {
      200: ApiModel.task_notes_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search task notes',
      operationId: 'task_notes_list',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .post('/api/task_notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_notes_createQuery,
    response: {
      201: 'TaskNote',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Create a task note',
      operationId: 'task_notes_create',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_notes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_notes_readParams,
    query: ApiModel.task_notes_readQuery,
    response: {
      200: 'TaskNote',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task note',
      operationId: 'task_notes_read',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .put('/api/task_notes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_notes_updateParams,
    query: ApiModel.task_notes_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task note',
      operationId: 'task_notes_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .patch('/api/task_notes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_notes_partial_updateParams,
    query: ApiModel.task_notes_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task note',
      operationId: 'task_notes_partial_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_statuses_listQuery,
    response: {
      200: ApiModel.task_statuses_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search task statuses',
      operationId: 'task_statuses_list',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .post('/api/task_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_statuses_createQuery,
    response: {
      201: 'TaskStatus',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Create a task status',
      operationId: 'task_statuses_create',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_statuses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_statuses_readParams,
    query: ApiModel.task_statuses_readQuery,
    response: {
      200: 'TaskStatus',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task status',
      operationId: 'task_statuses_read',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .put('/api/task_statuses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_statuses_updateParams,
    query: ApiModel.task_statuses_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task status',
      operationId: 'task_statuses_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .patch('/api/task_statuses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_statuses_partial_updateParams,
    query: ApiModel.task_statuses_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task status',
      operationId: 'task_statuses_partial_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_templates_listQuery,
    response: {
      200: ApiModel.task_templates_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search task templates',
      operationId: 'task_templates_list',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .post('/api/task_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.task_templates_createQuery,
    response: {
      201: 'TaskTemplate',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Create a task template',
      operationId: 'task_templates_create',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/task_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_templates_readParams,
    query: ApiModel.task_templates_readQuery,
    response: {
      200: 'TaskTemplate',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task template',
      operationId: 'task_templates_read',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .put('/api/task_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_templates_updateParams,
    query: ApiModel.task_templates_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task template',
      operationId: 'task_templates_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .patch('/api/task_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.task_templates_partial_updateParams,
    query: ApiModel.task_templates_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task template',
      operationId: 'task_templates_partial_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tasks_listQuery,
    response: {
      200: ApiModel.tasks_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve or search tasks',
      operationId: 'tasks_list',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .post('/api/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tasks_createQuery,
    response: {
      201: 'Task',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Create a task',
      operationId: 'tasks_create',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/tasks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_readParams,
    query: ApiModel.tasks_readQuery,
    response: {
      200: 'Task',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task',
      operationId: 'tasks_read',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .put('/api/tasks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_updateParams,
    query: ApiModel.tasks_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task',
      operationId: 'tasks_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .patch('/api/tasks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_partial_updateParams,
    query: ApiModel.tasks_partial_updateQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PracticeManagement'],
      description: 'Update an existing task',
      operationId: 'tasks_partial_update',
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
    },
  })
  .get('/api/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.transactions_listQuery,
    response: {
      200: ApiModel.transactions_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve or search insurance transactions associated with billing line items',
      operationId: 'transactions_list',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/transactions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.transactions_readParams,
    query: ApiModel.transactions_readQuery,
    response: {
      200: 'LineItemTransaction',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      description: 'Retrieve an existing insurance transaction',
      operationId: 'transactions_read',
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
    },
  })
  .get('/api/user_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.user_groups_listQuery,
    response: {
      200: ApiModel.user_groups_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administrative'],
      description: 'Retrieve or search user groups',
      operationId: 'user_groups_list',
      security: [{ drchrono_oauth2: [] }],
    },
  })
  .get('/api/user_groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.user_groups_readParams,
    query: ApiModel.user_groups_readQuery,
    response: {
      200: 'UserProfilesGroup',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administrative'],
      description: 'Retrieve an existing user group',
      operationId: 'user_groups_read',
      security: [{ drchrono_oauth2: [] }],
    },
  })
  .get('/api/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_listQuery,
    response: {
      200: ApiModel.users_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administrative'],
      description:
        'Retrieve or search users, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`',
      operationId: 'users_list',
      security: [{ drchrono_oauth2: [] }],
    },
  })
  .get('/api/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_readParams,
    query: ApiModel.users_readQuery,
    response: {
      200: 'UserProfile',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administrative'],
      description:
        'Retrieve an existing user, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`',
      operationId: 'users_read',
      security: [{ drchrono_oauth2: [] }],
    },
  })
