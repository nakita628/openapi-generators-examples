import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppointmentProfileSchema,
  AppointmentSchema,
  AppointmentTemplateSchema,
  BillingLineItemSchema,
  BillingProfileSchema,
  CarePlanSchema,
  CareTeamMemberSchema,
  CashPaymentLogSchema,
  CashPaymentSchema,
  ClaimBillingNotesSchema,
  ClinicalNoteSchema,
  ConsentFormSchema,
  CoverageSchema,
  CustomAppointmentFieldTypeSchema,
  CustomInsurancePlanNameSchema,
  CustomPatientFieldTypeSchema,
  CustomVitalTypeSchema,
  DoctorFeeScheduleSchema,
  DoctorMessageSchema,
  DoctorSchema,
  EOBObjectSchema,
  ImplantableDeviceSchema,
  InsuranceSchema,
  InventoryCategorySchema,
  InventoryVaccineSchema,
  LabOrderDocumentSchema,
  LabOrderSchema,
  LabResultSchema,
  LabTestSchema,
  LabVendorLocationSchema,
  LineItemTransactionSchema,
  OfficeSchema,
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
  PatientSchema,
  PatientVaccineRecordSchema,
  PhoneCallLogSchema,
  PrescriptionMessageSchema,
  ReminderProfileSchema,
  ScannedClinicalDocumentSchema,
  SoapNoteCustomReportSchema,
  SoapNoteLineItemFieldTypeSchema,
  SoapNoteLineItemFieldValueSchema,
  TaskCategorySchema,
  TaskNoteSchema,
  TaskSchema,
  TaskStatusSchema,
  TaskTemplateSchema,
  UserProfileSchema,
  UserProfilesGroupSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAllergies: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientAllergySchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAllergies: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientAllergySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAllergiesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientAllergySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAllergiesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAllergiesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendments: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'appointment?': type('number.integer').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientAmendmentSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAmendments: t.procedure
    .input(
      type({
        'appointment?': type('number.integer').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientAmendmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientAmendmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAmendmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAmendmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAmendmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfiles: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(AppointmentProfileSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentProfiles: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(AppointmentProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(AppointmentProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplates: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'profile?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(AppointmentTemplateSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentTemplates: t.procedure
    .input(
      type({
        'profile?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(AppointmentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'profile?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(AppointmentTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'profile?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'profile?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'profile?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointments: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'status?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(AppointmentSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointments: t.procedure
    .input(
      type({
        'status?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .output(AppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .output(AppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfiles: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(BillingProfileSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(BillingProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlans: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'plan_type?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CarePlanSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlansId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'plan_type?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(CarePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembers: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'appointment?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CareTeamMemberSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembersId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'appointment?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(CareTeamMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotes: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'appointment?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(ClaimBillingNotesSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClaimBillingNotes: t.procedure
    .input(
      type({
        'appointment?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(ClaimBillingNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(ClaimBillingNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypes: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(SoapNoteLineItemFieldTypeSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(SoapNoteLineItemFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValues: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'clinical_note_field?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(SoapNoteLineItemFieldValueSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClinicalNoteFieldValues: t.procedure
    .input(
      type({
        'clinical_note_field?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(SoapNoteLineItemFieldValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValuesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'clinical_note_field?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(SoapNoteLineItemFieldValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClinicalNoteFieldValuesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'clinical_note_field?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClinicalNoteFieldValuesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'clinical_note_field?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'clinical_note_template?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplates: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(SoapNoteCustomReportSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplatesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(SoapNoteCustomReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotes: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(ClinicalNoteSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'date_range?': type('string').describe(''),
        'date?': type('string').describe(''),
      }),
    )
    .output(ClinicalNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogs: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PhoneCallLogSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommLogs: t.procedure
    .input(
      type({
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PhoneCallLogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PhoneCallLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCommLogsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCommLogsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentForms: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(ConsentFormSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentForms: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(ConsentFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentFormsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(ConsentFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentFormsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsentFormsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdApplyToAppointment: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdUnapplyFromAppointment: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFields: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CustomAppointmentFieldTypeSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomAppointmentFields: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(CustomAppointmentFieldTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFieldsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(CustomAppointmentFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomAppointmentFieldsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomAppointmentFieldsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographics: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CustomPatientFieldTypeSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomDemographics: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(CustomPatientFieldTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographicsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(CustomPatientFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomDemographicsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomDemographicsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNames: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'user?': type('number.integer').describe(''),
        'name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CustomInsurancePlanNameSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNamesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'user?': type('number.integer').describe(''),
        'name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(CustomInsurancePlanNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitals: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CustomVitalTypeSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitalsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(CustomVitalTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctors: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(DoctorSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctorsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(DoctorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(ScannedClinicalDocumentSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure
    .input(
      type({
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(ScannedClinicalDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(ScannedClinicalDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecks: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'appointment?': type('number.integer').describe(''),
        'appointment_date?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'query_date_range?': type('string').describe(''),
        'appointment_date_range?': type('string').describe(''),
        'query_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CoverageSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecksId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'appointment_date?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'query_date_range?': type('string').describe(''),
        'appointment_date_range?': type('string').describe(''),
        'query_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
      }),
    )
    .output(CoverageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobs: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(EOBObjectSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEobs: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(EOBObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(EOBObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedules: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'code?': type('string').describe(''),
        'code_type?': type('string').describe(''),
        'since?': type('string').describe(''),
        'payer_id?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(DoctorFeeScheduleSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedulesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'code?': type('string').describe(''),
        'code_type?': type('string').describe(''),
        'since?': type('string').describe(''),
        'payer_id?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(DoctorFeeScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevices: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'mu_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'mu_date_range?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(ImplantableDeviceSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevicesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'mu_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'mu_date_range?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(ImplantableDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurances: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        payer_type: type('string').describe(''),
        'term?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(InsuranceSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurancesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        payer_type: type('string').describe(''),
        'term?': type('string').describe(''),
      }),
    )
    .output(InsuranceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategories: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(InventoryCategorySchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategoriesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(InventoryCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccines: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'status?': type('string').describe(''),
        'cvx_code?': type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(InventoryVaccineSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInventoryVaccines: t.procedure
    .input(
      type({
        'status?': type('string').describe(''),
        'cvx_code?': type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(InventoryVaccineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccinesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('string').describe(''),
        'cvx_code?': type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(InventoryVaccineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocuments: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(LabOrderDocumentSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabDocuments: t.procedure
    .input(
      type({
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabOrderDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabOrderDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabDocumentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrders: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(LabOrderSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabOrders: t.procedure
    .input(
      type({
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabOrdersId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabOrdersId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabOrdersId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummary: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(LabOrderSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummaryId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResults: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(LabResultSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabResults: t.procedure
    .input(
      type({
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTests: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(LabTestSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabTests: t.procedure
    .input(
      type({
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTestsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LabTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabTestsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabTestsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabTestsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'order?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItems: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'posted_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(BillingLineItemSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLineItems: t.procedure
    .input(
      type({
        'posted_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .output(BillingLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'posted_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .output(BillingLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLineItemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'posted_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLineItemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'posted_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLineItemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'posted_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedications: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientDrugSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMedications: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientDrugSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedicationsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientDrugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMedicationsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsIdAppendToPharmacyNote: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessages: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'responsible_user?': type('number.integer').describe(''),
        'updated_since?': type('string').describe(''),
        'received_since?': type('string').describe(''),
        'owner?': type('number.integer').describe(''),
        'type?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(DoctorMessageSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessages: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'responsible_user?': type('number.integer').describe(''),
        'updated_since?': type('string').describe(''),
        'received_since?': type('string').describe(''),
        'owner?': type('number.integer').describe(''),
        'type?': type('string').describe(''),
      }),
    )
    .output(DoctorMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'responsible_user?': type('number.integer').describe(''),
        'updated_since?': type('string').describe(''),
        'received_since?': type('string').describe(''),
        'owner?': type('number.integer').describe(''),
        'type?': type('string').describe(''),
      }),
    )
    .output(DoctorMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'responsible_user?': type('number.integer').describe(''),
        'updated_since?': type('string').describe(''),
        'received_since?': type('string').describe(''),
        'owner?': type('number.integer').describe(''),
        'type?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'responsible_user?': type('number.integer').describe(''),
        'updated_since?': type('string').describe(''),
        'received_since?': type('string').describe(''),
        'owner?': type('number.integer').describe(''),
        'type?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'responsible_user?': type('number.integer').describe(''),
        'updated_since?': type('string').describe(''),
        'received_since?': type('string').describe(''),
        'owner?': type('number.integer').describe(''),
        'type?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOffices: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(OfficeSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOfficesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOfficesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOfficesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOfficesIdAddExamRoom: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(OfficeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunications: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientCommunicationSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientCommunications: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientCommunicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunicationsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientCommunicationsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientCommunicationsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypes: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientFlagTypeSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientFlagTypes: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(PatientFlagTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(PatientFlagTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientFlagTypesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientFlagTypesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventions: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientInterventionSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientInterventions: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientInterventionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventionsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientInterventionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientInterventionsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientInterventionsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResults: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'ordering_doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientLabResultSetSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientLabResults: t.procedure
    .input(
      type({
        'ordering_doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientLabResultSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'ordering_doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientLabResultSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'ordering_doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'ordering_doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientLabResultsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'ordering_doctor?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessages: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientMessageSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientMessages: t.procedure
    .input(
      type({
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLog: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CashPaymentLogSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLogId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'office?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(CashPaymentLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPayments: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(CashPaymentSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPayments: t.procedure
    .input(
      type({
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(CashPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(CashPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExams: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientPhysicalExamSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPhysicalExams: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientPhysicalExamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExamsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientPhysicalExamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientPhysicalExamsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientPhysicalExamsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessments: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientRiskAssessmentSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientRiskAssessments: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientRiskAssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientRiskAssessmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientRiskAssessmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientRiskAssessmentsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecords: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'cvx_code?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientVaccineRecordSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientVaccineRecords: t.procedure
    .input(
      type({
        'cvx_code?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientVaccineRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecordsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'cvx_code?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientVaccineRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientVaccineRecordsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'cvx_code?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientVaccineRecordsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'cvx_code?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatients: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatients: t.procedure
    .input(
      type({
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdCcda: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdOnpatientAccess: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsIdOnpatientAccess: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsIdOnpatientAccess: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdQrda1: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'preferred_language?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
        'race?': type('string').describe(''),
        'chart_id?': type('string').describe(''),
        'email?': type('string').describe(''),
        'ethnicity?': type('string').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummary: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsSummary: t.procedure
    .input(
      type({
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
      }),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummaryId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsSummaryId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsSummaryId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsSummaryId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'first_name?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
        'gender?': type('string').describe(''),
        'since?': type('string').describe(''),
        'date_of_birth?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessages: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'parent_message?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PrescriptionMessageSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessagesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'parent_message?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PrescriptionMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblems: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(PatientProblemSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProblems: t.procedure
    .input(
      type({
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientProblemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(PatientProblemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProblemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiProblemsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProcedures: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'mu_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'mu_date_range?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(BillingLineItemSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProceduresId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'mu_date?': type('string').describe(''),
        'patient?': type('number.integer').describe(''),
        'doctor?': type('number.integer').describe(''),
        'mu_date_range?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'service_date?': type('string').describe(''),
      }),
    )
    .output(BillingLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfiles: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(ReminderProfileSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReminderProfiles: t.procedure
    .input(type({ 'doctor?': type('number.integer').describe('') }))
    .output(ReminderProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(ReminderProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiReminderProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReminderProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiReminderProfilesId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSublabs: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
      }),
    )
    .output(
      type({
        'data?': type(LabVendorLocationSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSublabs: t.procedure.output(LabVendorLocationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSublabsId: t.procedure
    .input(
      type({
        id: type('number.integer').describe(
          'A unique integer value identifying this lab vendor location.',
        ),
      }),
    )
    .output(LabVendorLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSublabsId: t.procedure
    .input(
      type({
        id: type('number.integer').describe(
          'A unique integer value identifying this lab vendor location.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSublabsId: t.procedure
    .input(
      type({
        id: type('number.integer').describe(
          'A unique integer value identifying this lab vendor location.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSublabsId: t.procedure
    .input(
      type({
        id: type('number.integer').describe(
          'A unique integer value identifying this lab vendor location.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategories: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(TaskCategorySchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskCategories: t.procedure
    .input(type({ 'since?': type('string').describe('') }))
    .output(TaskCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategoriesId: t.procedure
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .output(TaskCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskCategoriesId: t.procedure
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskCategoriesId: t.procedure
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotes: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'task?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(TaskNoteSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskNotes: t.procedure
    .input(
      type({ 'task?': type('number.integer').describe(''), 'since?': type('string').describe('') }),
    )
    .output(TaskNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'task?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
      }),
    )
    .output(TaskNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskNotesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'task?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskNotesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'task?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatuses: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'since?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(TaskStatusSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskStatuses: t.procedure
    .input(type({ 'since?': type('string').describe('') }))
    .output(TaskStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatusesId: t.procedure
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .output(TaskStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskStatusesId: t.procedure
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskStatusesId: t.procedure
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplates: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'assignee_user?': type('number.integer').describe(''),
        'status?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'category?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(TaskTemplateSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskTemplates: t.procedure
    .input(
      type({
        'assignee_user?': type('number.integer').describe(''),
        'status?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'category?': type('number.integer').describe(''),
      }),
    )
    .output(TaskTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'status?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'category?': type('number.integer').describe(''),
      }),
    )
    .output(TaskTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'status?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'category?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskTemplatesId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'status?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'category?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'status?': type('number.integer').describe(''),
        'category?': type('number.integer').describe(''),
        'due_at_date?': type('string').describe(''),
        'due_at_unknown?': type('string').describe(''),
        'since?': type('string').describe(''),
        'due_at_since?': type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'due_at_range?': type('string').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(TaskSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      type({
        'status?': type('number.integer').describe(''),
        'category?': type('number.integer').describe(''),
        'due_at_date?': type('string').describe(''),
        'due_at_unknown?': type('string').describe(''),
        'since?': type('string').describe(''),
        'due_at_since?': type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'due_at_range?': type('string').describe(''),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('number.integer').describe(''),
        'category?': type('number.integer').describe(''),
        'due_at_date?': type('string').describe(''),
        'due_at_unknown?': type('string').describe(''),
        'since?': type('string').describe(''),
        'due_at_since?': type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'due_at_range?': type('string').describe(''),
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('number.integer').describe(''),
        'category?': type('number.integer').describe(''),
        'due_at_date?': type('string').describe(''),
        'due_at_unknown?': type('string').describe(''),
        'since?': type('string').describe(''),
        'due_at_since?': type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'due_at_range?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'status?': type('number.integer').describe(''),
        'category?': type('number.integer').describe(''),
        'due_at_date?': type('string').describe(''),
        'due_at_unknown?': type('string').describe(''),
        'since?': type('string').describe(''),
        'due_at_since?': type('string').describe(''),
        'assignee_user?': type('number.integer').describe(''),
        'assignee_group?': type('number.integer').describe(''),
        'due_at_range?': type('string').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactions: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'line_item?': type('number.integer').describe(''),
        'posted_date?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(LineItemTransactionSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'line_item?': type('number.integer').describe(''),
        'posted_date?': type('string').describe(''),
        'appointment?': type('number.integer').describe(''),
        'since?': type('string').describe(''),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(LineItemTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroups: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(UserProfilesGroupSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroupsId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(UserProfilesGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('The pagination cursor value.'),
        'page_size?': type('number.integer').describe('Number of results to return per page.'),
        'doctor?': type('number.integer').describe(''),
      }),
    )
    .output(
      type({
        'data?': type(UserProfileSchema).array().describe('result data'),
        'next?': type('string').describe('Next Paginated page'),
        'previous?': type('string').describe('Previous paginated page'),
      }).describe('Paginated Result'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      type({ id: type('string').describe(''), 'doctor?': type('number.integer').describe('') }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
