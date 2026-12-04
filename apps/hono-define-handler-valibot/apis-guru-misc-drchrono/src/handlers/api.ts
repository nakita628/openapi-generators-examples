import { Hono } from 'hono'
import {
  getApiAllergiesHandler,
  postApiAllergiesHandler,
  getApiAllergiesIdHandler,
  putApiAllergiesIdHandler,
  patchApiAllergiesIdHandler,
  getApiAmendmentsHandler,
  postApiAmendmentsHandler,
  getApiAmendmentsIdHandler,
  putApiAmendmentsIdHandler,
  deleteApiAmendmentsIdHandler,
  patchApiAmendmentsIdHandler,
  getApiAppointmentProfilesHandler,
  postApiAppointmentProfilesHandler,
  getApiAppointmentProfilesIdHandler,
  putApiAppointmentProfilesIdHandler,
  deleteApiAppointmentProfilesIdHandler,
  patchApiAppointmentProfilesIdHandler,
  getApiAppointmentTemplatesHandler,
  postApiAppointmentTemplatesHandler,
  getApiAppointmentTemplatesIdHandler,
  putApiAppointmentTemplatesIdHandler,
  deleteApiAppointmentTemplatesIdHandler,
  patchApiAppointmentTemplatesIdHandler,
  getApiAppointmentsHandler,
  postApiAppointmentsHandler,
  getApiAppointmentsIdHandler,
  putApiAppointmentsIdHandler,
  deleteApiAppointmentsIdHandler,
  patchApiAppointmentsIdHandler,
  getApiBillingProfilesHandler,
  getApiBillingProfilesIdHandler,
  getApiCarePlansHandler,
  getApiCarePlansIdHandler,
  getApiCareTeamMembersHandler,
  getApiCareTeamMembersIdHandler,
  getApiClaimBillingNotesHandler,
  postApiClaimBillingNotesHandler,
  getApiClaimBillingNotesIdHandler,
  getApiClinicalNoteFieldTypesHandler,
  getApiClinicalNoteFieldTypesIdHandler,
  getApiClinicalNoteFieldValuesHandler,
  postApiClinicalNoteFieldValuesHandler,
  getApiClinicalNoteFieldValuesIdHandler,
  putApiClinicalNoteFieldValuesIdHandler,
  patchApiClinicalNoteFieldValuesIdHandler,
  getApiClinicalNoteTemplatesHandler,
  getApiClinicalNoteTemplatesIdHandler,
  getApiClinicalNotesHandler,
  getApiClinicalNotesIdHandler,
  getApiCommLogsHandler,
  postApiCommLogsHandler,
  getApiCommLogsIdHandler,
  putApiCommLogsIdHandler,
  patchApiCommLogsIdHandler,
  getApiConsentFormsHandler,
  postApiConsentFormsHandler,
  getApiConsentFormsIdHandler,
  putApiConsentFormsIdHandler,
  patchApiConsentFormsIdHandler,
  postApiConsentFormsIdApplyToAppointmentHandler,
  postApiConsentFormsIdUnapplyFromAppointmentHandler,
  getApiCustomAppointmentFieldsHandler,
  postApiCustomAppointmentFieldsHandler,
  getApiCustomAppointmentFieldsIdHandler,
  putApiCustomAppointmentFieldsIdHandler,
  patchApiCustomAppointmentFieldsIdHandler,
  getApiCustomDemographicsHandler,
  postApiCustomDemographicsHandler,
  getApiCustomDemographicsIdHandler,
  putApiCustomDemographicsIdHandler,
  patchApiCustomDemographicsIdHandler,
  getApiCustomInsurancePlanNamesHandler,
  getApiCustomInsurancePlanNamesIdHandler,
  getApiCustomVitalsHandler,
  getApiCustomVitalsIdHandler,
  getApiDoctorsHandler,
  getApiDoctorsIdHandler,
  getApiDocumentsHandler,
  postApiDocumentsHandler,
  getApiDocumentsIdHandler,
  putApiDocumentsIdHandler,
  deleteApiDocumentsIdHandler,
  patchApiDocumentsIdHandler,
  getApiEligibilityChecksHandler,
  getApiEligibilityChecksIdHandler,
  getApiEobsHandler,
  postApiEobsHandler,
  getApiEobsIdHandler,
  getApiFeeSchedulesHandler,
  getApiFeeSchedulesIdHandler,
  getApiImplantableDevicesHandler,
  getApiImplantableDevicesIdHandler,
  getApiInsurancesHandler,
  getApiInsurancesIdHandler,
  getApiInventoryCategoriesHandler,
  getApiInventoryCategoriesIdHandler,
  getApiInventoryVaccinesHandler,
  postApiInventoryVaccinesHandler,
  getApiInventoryVaccinesIdHandler,
  getApiLabDocumentsHandler,
  postApiLabDocumentsHandler,
  getApiLabDocumentsIdHandler,
  putApiLabDocumentsIdHandler,
  deleteApiLabDocumentsIdHandler,
  patchApiLabDocumentsIdHandler,
  getApiLabOrdersHandler,
  postApiLabOrdersHandler,
  getApiLabOrdersIdHandler,
  putApiLabOrdersIdHandler,
  deleteApiLabOrdersIdHandler,
  patchApiLabOrdersIdHandler,
  getApiLabOrdersSummaryHandler,
  getApiLabOrdersSummaryIdHandler,
  getApiLabResultsHandler,
  postApiLabResultsHandler,
  getApiLabResultsIdHandler,
  putApiLabResultsIdHandler,
  deleteApiLabResultsIdHandler,
  patchApiLabResultsIdHandler,
  getApiLabTestsHandler,
  postApiLabTestsHandler,
  getApiLabTestsIdHandler,
  putApiLabTestsIdHandler,
  deleteApiLabTestsIdHandler,
  patchApiLabTestsIdHandler,
  getApiLineItemsHandler,
  postApiLineItemsHandler,
  getApiLineItemsIdHandler,
  putApiLineItemsIdHandler,
  deleteApiLineItemsIdHandler,
  patchApiLineItemsIdHandler,
  getApiMedicationsHandler,
  postApiMedicationsHandler,
  getApiMedicationsIdHandler,
  putApiMedicationsIdHandler,
  patchApiMedicationsIdHandler,
  patchApiMedicationsIdAppendToPharmacyNoteHandler,
  getApiMessagesHandler,
  postApiMessagesHandler,
  getApiMessagesIdHandler,
  putApiMessagesIdHandler,
  deleteApiMessagesIdHandler,
  patchApiMessagesIdHandler,
  getApiOfficesHandler,
  getApiOfficesIdHandler,
  putApiOfficesIdHandler,
  patchApiOfficesIdHandler,
  postApiOfficesIdAddExamRoomHandler,
  getApiPatientCommunicationsHandler,
  postApiPatientCommunicationsHandler,
  getApiPatientCommunicationsIdHandler,
  putApiPatientCommunicationsIdHandler,
  patchApiPatientCommunicationsIdHandler,
  getApiPatientFlagTypesHandler,
  postApiPatientFlagTypesHandler,
  getApiPatientFlagTypesIdHandler,
  putApiPatientFlagTypesIdHandler,
  patchApiPatientFlagTypesIdHandler,
  getApiPatientInterventionsHandler,
  postApiPatientInterventionsHandler,
  getApiPatientInterventionsIdHandler,
  putApiPatientInterventionsIdHandler,
  patchApiPatientInterventionsIdHandler,
  getApiPatientLabResultsHandler,
  postApiPatientLabResultsHandler,
  getApiPatientLabResultsIdHandler,
  putApiPatientLabResultsIdHandler,
  deleteApiPatientLabResultsIdHandler,
  patchApiPatientLabResultsIdHandler,
  getApiPatientMessagesHandler,
  postApiPatientMessagesHandler,
  getApiPatientMessagesIdHandler,
  putApiPatientMessagesIdHandler,
  patchApiPatientMessagesIdHandler,
  getApiPatientPaymentLogHandler,
  getApiPatientPaymentLogIdHandler,
  getApiPatientPaymentsHandler,
  postApiPatientPaymentsHandler,
  getApiPatientPaymentsIdHandler,
  getApiPatientPhysicalExamsHandler,
  postApiPatientPhysicalExamsHandler,
  getApiPatientPhysicalExamsIdHandler,
  putApiPatientPhysicalExamsIdHandler,
  patchApiPatientPhysicalExamsIdHandler,
  getApiPatientRiskAssessmentsHandler,
  postApiPatientRiskAssessmentsHandler,
  getApiPatientRiskAssessmentsIdHandler,
  putApiPatientRiskAssessmentsIdHandler,
  patchApiPatientRiskAssessmentsIdHandler,
  getApiPatientVaccineRecordsHandler,
  postApiPatientVaccineRecordsHandler,
  getApiPatientVaccineRecordsIdHandler,
  putApiPatientVaccineRecordsIdHandler,
  patchApiPatientVaccineRecordsIdHandler,
  getApiPatientsHandler,
  postApiPatientsHandler,
  getApiPatientsIdHandler,
  putApiPatientsIdHandler,
  deleteApiPatientsIdHandler,
  patchApiPatientsIdHandler,
  getApiPatientsIdCcdaHandler,
  getApiPatientsIdOnpatientAccessHandler,
  postApiPatientsIdOnpatientAccessHandler,
  deleteApiPatientsIdOnpatientAccessHandler,
  getApiPatientsIdQrda1Handler,
  getApiPatientsSummaryHandler,
  postApiPatientsSummaryHandler,
  getApiPatientsSummaryIdHandler,
  putApiPatientsSummaryIdHandler,
  deleteApiPatientsSummaryIdHandler,
  patchApiPatientsSummaryIdHandler,
  getApiPrescriptionMessagesHandler,
  getApiPrescriptionMessagesIdHandler,
  getApiProblemsHandler,
  postApiProblemsHandler,
  getApiProblemsIdHandler,
  putApiProblemsIdHandler,
  patchApiProblemsIdHandler,
  getApiProceduresHandler,
  getApiProceduresIdHandler,
  getApiReminderProfilesHandler,
  postApiReminderProfilesHandler,
  getApiReminderProfilesIdHandler,
  putApiReminderProfilesIdHandler,
  deleteApiReminderProfilesIdHandler,
  patchApiReminderProfilesIdHandler,
  getApiSublabsHandler,
  postApiSublabsHandler,
  getApiSublabsIdHandler,
  putApiSublabsIdHandler,
  deleteApiSublabsIdHandler,
  patchApiSublabsIdHandler,
  getApiTaskCategoriesHandler,
  postApiTaskCategoriesHandler,
  getApiTaskCategoriesIdHandler,
  putApiTaskCategoriesIdHandler,
  patchApiTaskCategoriesIdHandler,
  getApiTaskNotesHandler,
  postApiTaskNotesHandler,
  getApiTaskNotesIdHandler,
  putApiTaskNotesIdHandler,
  patchApiTaskNotesIdHandler,
  getApiTaskStatusesHandler,
  postApiTaskStatusesHandler,
  getApiTaskStatusesIdHandler,
  putApiTaskStatusesIdHandler,
  patchApiTaskStatusesIdHandler,
  getApiTaskTemplatesHandler,
  postApiTaskTemplatesHandler,
  getApiTaskTemplatesIdHandler,
  putApiTaskTemplatesIdHandler,
  patchApiTaskTemplatesIdHandler,
  getApiTasksHandler,
  postApiTasksHandler,
  getApiTasksIdHandler,
  putApiTasksIdHandler,
  patchApiTasksIdHandler,
  getApiTransactionsHandler,
  getApiTransactionsIdHandler,
  getApiUserGroupsHandler,
  getApiUserGroupsIdHandler,
  getApiUsersHandler,
  getApiUsersIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/allergies',
    getApiAllergiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/allergies',
    postApiAllergiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/allergies/:id',
    getApiAllergiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/allergies/:id',
    putApiAllergiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/allergies/:id',
    patchApiAllergiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/amendments',
    getApiAmendmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/amendments',
    postApiAmendmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/amendments/:id',
    getApiAmendmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/amendments/:id',
    putApiAmendmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/amendments/:id',
    deleteApiAmendmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/amendments/:id',
    patchApiAmendmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/appointment_profiles',
    getApiAppointmentProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/appointment_profiles',
    postApiAppointmentProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/appointment_profiles/:id',
    getApiAppointmentProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/appointment_profiles/:id',
    putApiAppointmentProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/appointment_profiles/:id',
    deleteApiAppointmentProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/appointment_profiles/:id',
    patchApiAppointmentProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/appointment_templates',
    getApiAppointmentTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/appointment_templates',
    postApiAppointmentTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/appointment_templates/:id',
    getApiAppointmentTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/appointment_templates/:id',
    putApiAppointmentTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/appointment_templates/:id',
    deleteApiAppointmentTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/appointment_templates/:id',
    patchApiAppointmentTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/appointments',
    getApiAppointmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/appointments',
    postApiAppointmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/appointments/:id',
    getApiAppointmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/appointments/:id',
    putApiAppointmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/appointments/:id',
    deleteApiAppointmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/appointments/:id',
    patchApiAppointmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billing_profiles',
    getApiBillingProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billing_profiles/:id',
    getApiBillingProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/care_plans',
    getApiCarePlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/care_plans/:id',
    getApiCarePlansIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/care_team_members',
    getApiCareTeamMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/care_team_members/:id',
    getApiCareTeamMembersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/claim_billing_notes',
    getApiClaimBillingNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/claim_billing_notes',
    postApiClaimBillingNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/claim_billing_notes/:id',
    getApiClaimBillingNotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_note_field_types',
    getApiClinicalNoteFieldTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_note_field_types/:id',
    getApiClinicalNoteFieldTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_note_field_values',
    getApiClinicalNoteFieldValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/clinical_note_field_values',
    postApiClinicalNoteFieldValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_note_field_values/:id',
    getApiClinicalNoteFieldValuesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/clinical_note_field_values/:id',
    putApiClinicalNoteFieldValuesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/clinical_note_field_values/:id',
    patchApiClinicalNoteFieldValuesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_note_templates',
    getApiClinicalNoteTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_note_templates/:id',
    getApiClinicalNoteTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_notes',
    getApiClinicalNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/clinical_notes/:id',
    getApiClinicalNotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comm_logs',
    getApiCommLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/comm_logs',
    postApiCommLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comm_logs/:id',
    getApiCommLogsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/comm_logs/:id',
    putApiCommLogsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/comm_logs/:id',
    patchApiCommLogsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consent_forms',
    getApiConsentFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consent_forms',
    postApiConsentFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consent_forms/:id',
    getApiConsentFormsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/consent_forms/:id',
    putApiConsentFormsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/consent_forms/:id',
    patchApiConsentFormsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consent_forms/:id/apply_to_appointment',
    postApiConsentFormsIdApplyToAppointmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consent_forms/:id/unapply_from_appointment',
    postApiConsentFormsIdUnapplyFromAppointmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_appointment_fields',
    getApiCustomAppointmentFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/custom_appointment_fields',
    postApiCustomAppointmentFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_appointment_fields/:id',
    getApiCustomAppointmentFieldsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/custom_appointment_fields/:id',
    putApiCustomAppointmentFieldsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/custom_appointment_fields/:id',
    patchApiCustomAppointmentFieldsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_demographics',
    getApiCustomDemographicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/custom_demographics',
    postApiCustomDemographicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_demographics/:id',
    getApiCustomDemographicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/custom_demographics/:id',
    putApiCustomDemographicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/custom_demographics/:id',
    patchApiCustomDemographicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_insurance_plan_names',
    getApiCustomInsurancePlanNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_insurance_plan_names/:id',
    getApiCustomInsurancePlanNamesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_vitals',
    getApiCustomVitalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/custom_vitals/:id',
    getApiCustomVitalsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/doctors',
    getApiDoctorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/doctors/:id',
    getApiDoctorsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/documents',
    getApiDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/documents',
    postApiDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/documents/:id',
    getApiDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/documents/:id',
    putApiDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/documents/:id',
    deleteApiDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/documents/:id',
    patchApiDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/eligibility_checks',
    getApiEligibilityChecksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/eligibility_checks/:id',
    getApiEligibilityChecksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/eobs',
    getApiEobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/eobs',
    postApiEobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/eobs/:id',
    getApiEobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fee_schedules',
    getApiFeeSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fee_schedules/:id',
    getApiFeeSchedulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/implantable_devices',
    getApiImplantableDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/implantable_devices/:id',
    getApiImplantableDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/insurances',
    getApiInsurancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/insurances/:id',
    getApiInsurancesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/inventory_categories',
    getApiInventoryCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/inventory_categories/:id',
    getApiInventoryCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/inventory_vaccines',
    getApiInventoryVaccinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/inventory_vaccines',
    postApiInventoryVaccinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/inventory_vaccines/:id',
    getApiInventoryVaccinesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_documents',
    getApiLabDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lab_documents',
    postApiLabDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_documents/:id',
    getApiLabDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/lab_documents/:id',
    putApiLabDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/lab_documents/:id',
    deleteApiLabDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/lab_documents/:id',
    patchApiLabDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_orders',
    getApiLabOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lab_orders',
    postApiLabOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_orders/:id',
    getApiLabOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/lab_orders/:id',
    putApiLabOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/lab_orders/:id',
    deleteApiLabOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/lab_orders/:id',
    patchApiLabOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_orders_summary',
    getApiLabOrdersSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_orders_summary/:id',
    getApiLabOrdersSummaryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_results',
    getApiLabResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lab_results',
    postApiLabResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_results/:id',
    getApiLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/lab_results/:id',
    putApiLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/lab_results/:id',
    deleteApiLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/lab_results/:id',
    patchApiLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_tests',
    getApiLabTestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lab_tests',
    postApiLabTestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lab_tests/:id',
    getApiLabTestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/lab_tests/:id',
    putApiLabTestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/lab_tests/:id',
    deleteApiLabTestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/lab_tests/:id',
    patchApiLabTestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/line_items',
    getApiLineItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/line_items',
    postApiLineItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/line_items/:id',
    getApiLineItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/line_items/:id',
    putApiLineItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/line_items/:id',
    deleteApiLineItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/line_items/:id',
    patchApiLineItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/medications',
    getApiMedicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/medications',
    postApiMedicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/medications/:id',
    getApiMedicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/medications/:id',
    putApiMedicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/medications/:id',
    patchApiMedicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/medications/:id/append_to_pharmacy_note',
    patchApiMedicationsIdAppendToPharmacyNoteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/messages',
    getApiMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/messages',
    postApiMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/messages/:id',
    getApiMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/messages/:id',
    putApiMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/messages/:id',
    deleteApiMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/messages/:id',
    patchApiMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/offices',
    getApiOfficesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/offices/:id',
    getApiOfficesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/offices/:id',
    putApiOfficesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/offices/:id',
    patchApiOfficesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/offices/:id/add_exam_room',
    postApiOfficesIdAddExamRoomHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_communications',
    getApiPatientCommunicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_communications',
    postApiPatientCommunicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_communications/:id',
    getApiPatientCommunicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_communications/:id',
    putApiPatientCommunicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_communications/:id',
    patchApiPatientCommunicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_flag_types',
    getApiPatientFlagTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_flag_types',
    postApiPatientFlagTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_flag_types/:id',
    getApiPatientFlagTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_flag_types/:id',
    putApiPatientFlagTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_flag_types/:id',
    patchApiPatientFlagTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_interventions',
    getApiPatientInterventionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_interventions',
    postApiPatientInterventionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_interventions/:id',
    getApiPatientInterventionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_interventions/:id',
    putApiPatientInterventionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_interventions/:id',
    patchApiPatientInterventionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_lab_results',
    getApiPatientLabResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_lab_results',
    postApiPatientLabResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_lab_results/:id',
    getApiPatientLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_lab_results/:id',
    putApiPatientLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/patient_lab_results/:id',
    deleteApiPatientLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_lab_results/:id',
    patchApiPatientLabResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_messages',
    getApiPatientMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_messages',
    postApiPatientMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_messages/:id',
    getApiPatientMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_messages/:id',
    putApiPatientMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_messages/:id',
    patchApiPatientMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_payment_log',
    getApiPatientPaymentLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_payment_log/:id',
    getApiPatientPaymentLogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_payments',
    getApiPatientPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_payments',
    postApiPatientPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_payments/:id',
    getApiPatientPaymentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_physical_exams',
    getApiPatientPhysicalExamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_physical_exams',
    postApiPatientPhysicalExamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_physical_exams/:id',
    getApiPatientPhysicalExamsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_physical_exams/:id',
    putApiPatientPhysicalExamsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_physical_exams/:id',
    patchApiPatientPhysicalExamsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_risk_assessments',
    getApiPatientRiskAssessmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_risk_assessments',
    postApiPatientRiskAssessmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_risk_assessments/:id',
    getApiPatientRiskAssessmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_risk_assessments/:id',
    putApiPatientRiskAssessmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_risk_assessments/:id',
    patchApiPatientRiskAssessmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_vaccine_records',
    getApiPatientVaccineRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patient_vaccine_records',
    postApiPatientVaccineRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patient_vaccine_records/:id',
    getApiPatientVaccineRecordsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patient_vaccine_records/:id',
    putApiPatientVaccineRecordsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patient_vaccine_records/:id',
    patchApiPatientVaccineRecordsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients',
    getApiPatientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patients',
    postApiPatientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients/:id',
    getApiPatientsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patients/:id',
    putApiPatientsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/patients/:id',
    deleteApiPatientsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patients/:id',
    patchApiPatientsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients/:id/ccda',
    getApiPatientsIdCcdaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients/:id/onpatient_access',
    getApiPatientsIdOnpatientAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patients/:id/onpatient_access',
    postApiPatientsIdOnpatientAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/patients/:id/onpatient_access',
    deleteApiPatientsIdOnpatientAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients/:id/qrda1',
    getApiPatientsIdQrda1Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients_summary',
    getApiPatientsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patients_summary',
    postApiPatientsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patients_summary/:id',
    getApiPatientsSummaryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/patients_summary/:id',
    putApiPatientsSummaryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/patients_summary/:id',
    deleteApiPatientsSummaryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patients_summary/:id',
    patchApiPatientsSummaryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prescription_messages',
    getApiPrescriptionMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prescription_messages/:id',
    getApiPrescriptionMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/problems',
    getApiProblemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/problems',
    postApiProblemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/problems/:id',
    getApiProblemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/problems/:id',
    putApiProblemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/problems/:id',
    patchApiProblemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/procedures',
    getApiProceduresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/procedures/:id',
    getApiProceduresIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reminder_profiles',
    getApiReminderProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reminder_profiles',
    postApiReminderProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reminder_profiles/:id',
    getApiReminderProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/reminder_profiles/:id',
    putApiReminderProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/reminder_profiles/:id',
    deleteApiReminderProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/reminder_profiles/:id',
    patchApiReminderProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/sublabs',
    getApiSublabsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/sublabs',
    postApiSublabsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/sublabs/:id',
    getApiSublabsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/sublabs/:id',
    putApiSublabsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/sublabs/:id',
    deleteApiSublabsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/sublabs/:id',
    patchApiSublabsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_categories',
    getApiTaskCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/task_categories',
    postApiTaskCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_categories/:id',
    getApiTaskCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/task_categories/:id',
    putApiTaskCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/task_categories/:id',
    patchApiTaskCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_notes',
    getApiTaskNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/task_notes',
    postApiTaskNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_notes/:id',
    getApiTaskNotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/task_notes/:id',
    putApiTaskNotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/task_notes/:id',
    patchApiTaskNotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_statuses',
    getApiTaskStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/task_statuses',
    postApiTaskStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_statuses/:id',
    getApiTaskStatusesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/task_statuses/:id',
    putApiTaskStatusesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/task_statuses/:id',
    patchApiTaskStatusesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_templates',
    getApiTaskTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/task_templates',
    postApiTaskTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task_templates/:id',
    getApiTaskTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/task_templates/:id',
    putApiTaskTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/task_templates/:id',
    patchApiTaskTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks',
    getApiTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks',
    postApiTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id',
    getApiTasksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/tasks/:id',
    putApiTasksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tasks/:id',
    patchApiTasksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transactions',
    getApiTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transactions/:id',
    getApiTransactionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user_groups',
    getApiUserGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user_groups/:id',
    getApiUserGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users',
    getApiUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id',
    getApiUsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
