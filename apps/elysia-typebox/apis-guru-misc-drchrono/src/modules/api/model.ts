import { t, type UnwrapSchema } from 'elysia'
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

export const ApiModel = {
  allergies_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  allergies_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientAllergySchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  allergies_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  allergies_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  allergies_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  allergies_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  allergies_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  allergies_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  allergies_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  amendments_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  amendments_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientAmendmentSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  amendments_createQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  amendments_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  amendments_readQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  amendments_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  amendments_updateQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  amendments_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  amendments_deleteQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  amendments_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  amendments_partial_updateQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_profiles_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_profiles_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(AppointmentProfileSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  appointment_profiles_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_profiles_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointment_profiles_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_profiles_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointment_profiles_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_profiles_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointment_profiles_deleteQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_profiles_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  appointment_profiles_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_templates_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    profile: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'profile', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_templates_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(AppointmentTemplateSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  appointment_templates_createQuery: t.Object({
    profile: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'profile', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_templates_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointment_templates_readQuery: t.Object({
    profile: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'profile', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_templates_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointment_templates_updateQuery: t.Object({
    profile: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'profile', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_templates_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointment_templates_deleteQuery: t.Object({
    profile: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'profile', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointment_templates_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  appointment_templates_partial_updateQuery: t.Object({
    profile: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'profile', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  appointments_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    status: t.Optional(t.String({ title: 'status', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  appointments_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(AppointmentSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  appointments_createQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  appointments_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointments_readQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  appointments_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointments_updateQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  appointments_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointments_deleteQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  appointments_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  appointments_partial_updateQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  billing_profiles_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  billing_profiles_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(BillingProfileSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  billing_profiles_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  billing_profiles_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  care_plans_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    plan_type: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'plan_type', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  care_plans_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(CarePlanSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  care_plans_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  care_plans_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    plan_type: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'plan_type', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  care_team_members_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  care_team_members_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(CareTeamMemberSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  care_team_members_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  care_team_members_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  claim_billing_notes_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  claim_billing_notes_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(ClaimBillingNotesSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  claim_billing_notes_createQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  claim_billing_notes_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  claim_billing_notes_readQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_types_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_types_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(SoapNoteLineItemFieldTypeSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  clinical_note_field_types_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  clinical_note_field_types_readQuery: t.Object({
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_values_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    clinical_note_field: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_field', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_values_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(SoapNoteLineItemFieldValueSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  clinical_note_field_values_createQuery: t.Object({
    clinical_note_field: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_field', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_values_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  clinical_note_field_values_readQuery: t.Object({
    clinical_note_field: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_field', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_values_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  clinical_note_field_values_updateQuery: t.Object({
    clinical_note_field: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_field', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_field_values_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  clinical_note_field_values_partial_updateQuery: t.Object({
    clinical_note_field: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_field', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    clinical_note_template: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'clinical_note_template', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_templates_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_note_templates_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(SoapNoteCustomReportSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  clinical_note_templates_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  clinical_note_templates_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  clinical_notes_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  clinical_notes_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(ClinicalNoteSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  clinical_notes_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  clinical_notes_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_range: t.Optional(t.String({ title: 'date_range', description: '' })),
    date: t.Optional(t.String({ title: 'date', description: '' })),
  }),
  comm_logs_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  comm_logs_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(PhoneCallLogSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  comm_logs_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  comm_logs_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  comm_logs_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  comm_logs_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  comm_logs_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  comm_logs_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  comm_logs_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(ConsentFormSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  consent_forms_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  consent_forms_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  consent_forms_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  consent_forms_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_apply_to_appointmentParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  consent_forms_apply_to_appointmentQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  consent_forms_unapply_from_appointmentParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  consent_forms_unapply_from_appointmentQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_appointment_fields_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_appointment_fields_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(CustomAppointmentFieldTypeSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  custom_appointment_fields_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_appointment_fields_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  custom_appointment_fields_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_appointment_fields_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  custom_appointment_fields_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_appointment_fields_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  custom_appointment_fields_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_demographics_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_demographics_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(CustomPatientFieldTypeSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  custom_demographics_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_demographics_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  custom_demographics_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_demographics_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  custom_demographics_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_demographics_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  custom_demographics_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_insurance_plan_names_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    user: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'user', description: '' })),
    name: t.Optional(t.String({ title: 'name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_insurance_plan_names_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(CustomInsurancePlanNameSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  custom_insurance_plan_names_readParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  custom_insurance_plan_names_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    user: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'user', description: '' })),
    name: t.Optional(t.String({ title: 'name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_vitals_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  custom_vitals_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(CustomVitalTypeSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  custom_vitals_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  custom_vitals_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  doctors_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  doctors_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(DoctorSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  doctors_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  doctors_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  documents_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  documents_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(ScannedClinicalDocumentSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  documents_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  documents_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  documents_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  documents_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  documents_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  documents_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  documents_deleteQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  documents_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  documents_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  eligibility_checks_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    appointment_date: t.Optional(t.String({ title: 'appointment_date', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    query_date_range: t.Optional(t.String({ title: 'query_date_range', description: '' })),
    appointment_date_range: t.Optional(
      t.String({ title: 'appointment_date_range', description: '' }),
    ),
    query_date: t.Optional(t.String({ title: 'query_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
  }),
  eligibility_checks_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(CoverageSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  eligibility_checks_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  eligibility_checks_readQuery: t.Object({
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    appointment_date: t.Optional(t.String({ title: 'appointment_date', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    query_date_range: t.Optional(t.String({ title: 'query_date_range', description: '' })),
    appointment_date_range: t.Optional(
      t.String({ title: 'appointment_date_range', description: '' }),
    ),
    query_date: t.Optional(t.String({ title: 'query_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
  }),
  eobs_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  eobs_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(EOBObjectSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  eobs_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  eobs_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  eobs_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  fee_schedules_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    code: t.Optional(t.String({ title: 'code', description: '' })),
    code_type: t.Optional(t.String({ title: 'code_type', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    payer_id: t.Optional(t.String({ title: 'payer_id', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  fee_schedules_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(DoctorFeeScheduleSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  fee_schedules_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  fee_schedules_readQuery: t.Object({
    code: t.Optional(t.String({ title: 'code', description: '' })),
    code_type: t.Optional(t.String({ title: 'code_type', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    payer_id: t.Optional(t.String({ title: 'payer_id', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  implantable_devices_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    mu_date: t.Optional(t.String({ title: 'mu_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    mu_date_range: t.Optional(t.String({ title: 'mu_date_range', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  implantable_devices_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(ImplantableDeviceSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  implantable_devices_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  implantable_devices_readQuery: t.Object({
    mu_date: t.Optional(t.String({ title: 'mu_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    mu_date_range: t.Optional(t.String({ title: 'mu_date_range', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  insurances_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    payer_type: t.String({ title: '', description: '' }),
    term: t.Optional(t.String({ title: '', description: '' })),
  }),
  insurances_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(InsuranceSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  insurances_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  insurances_readQuery: t.Object({
    payer_type: t.String({ title: '', description: '' }),
    term: t.Optional(t.String({ title: '', description: '' })),
  }),
  inventory_categories_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  inventory_categories_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(InventoryCategorySchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  inventory_categories_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  inventory_categories_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  inventory_vaccines_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    status: t.Optional(t.String({ title: 'status', description: '' })),
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  inventory_vaccines_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(InventoryVaccineSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  inventory_vaccines_createQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  inventory_vaccines_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  inventory_vaccines_readQuery: t.Object({
    status: t.Optional(t.String({ title: 'status', description: '' })),
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_documents_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_documents_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(LabOrderDocumentSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  lab_documents_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_documents_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_documents_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_documents_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_documents_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_documents_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_documents_deleteQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_documents_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_documents_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(LabOrderSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  lab_orders_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_orders_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_orders_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_orders_deleteQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_orders_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_summary_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_orders_summary_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(LabOrderSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  lab_orders_summary_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_orders_summary_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_results_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_results_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(LabResultSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  lab_results_createQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_results_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_results_readQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_results_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_results_updateQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_results_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_results_deleteQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_results_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_results_partial_updateQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_tests_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_tests_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(LabTestSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  lab_tests_createQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_tests_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_tests_readQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_tests_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_tests_updateQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_tests_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_tests_deleteQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  lab_tests_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  lab_tests_partial_updateQuery: t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'order', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  line_items_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  line_items_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(BillingLineItemSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  line_items_createQuery: t.Object({
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  line_items_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  line_items_readQuery: t.Object({
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  line_items_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  line_items_updateQuery: t.Object({
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  line_items_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  line_items_deleteQuery: t.Object({
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  line_items_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  line_items_partial_updateQuery: t.Object({
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  medications_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  medications_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(PatientDrugSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  medications_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  medications_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  medications_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  medications_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  medications_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  medications_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  medications_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  medications_append_to_pharmacy_noteParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  medications_append_to_pharmacy_noteQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  messages_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    responsible_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'responsible_user', description: '' }),
    ),
    updated_since: t.Optional(t.String({ title: 'updated_since', description: '' })),
    received_since: t.Optional(t.String({ title: 'received_since', description: '' })),
    owner: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'owner', description: '' })),
    type: t.Optional(t.String({ title: 'type', description: '' })),
  }),
  messages_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(DoctorMessageSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  messages_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    responsible_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'responsible_user', description: '' }),
    ),
    updated_since: t.Optional(t.String({ title: 'updated_since', description: '' })),
    received_since: t.Optional(t.String({ title: 'received_since', description: '' })),
    owner: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'owner', description: '' })),
    type: t.Optional(t.String({ title: 'type', description: '' })),
  }),
  messages_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  messages_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    responsible_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'responsible_user', description: '' }),
    ),
    updated_since: t.Optional(t.String({ title: 'updated_since', description: '' })),
    received_since: t.Optional(t.String({ title: 'received_since', description: '' })),
    owner: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'owner', description: '' })),
    type: t.Optional(t.String({ title: 'type', description: '' })),
  }),
  messages_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  messages_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    responsible_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'responsible_user', description: '' }),
    ),
    updated_since: t.Optional(t.String({ title: 'updated_since', description: '' })),
    received_since: t.Optional(t.String({ title: 'received_since', description: '' })),
    owner: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'owner', description: '' })),
    type: t.Optional(t.String({ title: 'type', description: '' })),
  }),
  messages_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  messages_deleteQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    responsible_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'responsible_user', description: '' }),
    ),
    updated_since: t.Optional(t.String({ title: 'updated_since', description: '' })),
    received_since: t.Optional(t.String({ title: 'received_since', description: '' })),
    owner: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'owner', description: '' })),
    type: t.Optional(t.String({ title: 'type', description: '' })),
  }),
  messages_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  messages_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    responsible_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'responsible_user', description: '' }),
    ),
    updated_since: t.Optional(t.String({ title: 'updated_since', description: '' })),
    received_since: t.Optional(t.String({ title: 'received_since', description: '' })),
    owner: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'owner', description: '' })),
    type: t.Optional(t.String({ title: 'type', description: '' })),
  }),
  offices_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  offices_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(OfficeSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  offices_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  offices_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  offices_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  offices_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  offices_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  offices_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  offices_add_exam_roomParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  offices_add_exam_roomQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_communications_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_communications_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientCommunicationSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_communications_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_communications_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_communications_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_communications_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_communications_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_communications_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_communications_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_flag_types_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_flag_types_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientFlagTypeSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_flag_types_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_flag_types_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_flag_types_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_flag_types_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_flag_types_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_flag_types_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_flag_types_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_interventions_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_interventions_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientInterventionSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_interventions_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_interventions_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_interventions_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_interventions_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_interventions_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_interventions_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_interventions_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_lab_results_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    ordering_doctor: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'ordering_doctor', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_lab_results_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientLabResultSetSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_lab_results_createQuery: t.Object({
    ordering_doctor: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'ordering_doctor', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_lab_results_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_lab_results_readQuery: t.Object({
    ordering_doctor: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'ordering_doctor', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_lab_results_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_lab_results_updateQuery: t.Object({
    ordering_doctor: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'ordering_doctor', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_lab_results_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_lab_results_deleteQuery: t.Object({
    ordering_doctor: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'ordering_doctor', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_lab_results_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_lab_results_partial_updateQuery: t.Object({
    ordering_doctor: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'ordering_doctor', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_messages_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_messages_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientMessageSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_messages_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_messages_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_messages_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_messages_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_messages_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_messages_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_messages_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_payment_log_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_payment_log_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(CashPaymentLogSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_payment_log_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_payment_log_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    office: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'office', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_payments_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_payments_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(CashPaymentSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_payments_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_payments_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_payments_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_physical_exams_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_physical_exams_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientPhysicalExamSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_physical_exams_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_physical_exams_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_physical_exams_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_physical_exams_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_physical_exams_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_physical_exams_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_physical_exams_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_risk_assessments_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_risk_assessments_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientRiskAssessmentSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_risk_assessments_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_risk_assessments_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_risk_assessments_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_risk_assessments_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_risk_assessments_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_risk_assessments_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_risk_assessments_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_vaccine_records_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_vaccine_records_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientVaccineRecordSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patient_vaccine_records_createQuery: t.Object({
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_vaccine_records_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_vaccine_records_readQuery: t.Object({
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_vaccine_records_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patient_vaccine_records_updateQuery: t.Object({
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patient_vaccine_records_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patient_vaccine_records_partial_updateQuery: t.Object({
    cvx_code: t.Optional(t.String({ title: 'cvx_code', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  patients_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(PatientSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patients_createQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_readQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_updateQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_deleteQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_partial_updateQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_ccdaParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_ccdaQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_onpatient_access_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_onpatient_access_readQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_onpatient_access_createParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patients_onpatient_access_createQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_onpatient_access_deleteParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  patients_onpatient_access_deleteQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_qrda1Params: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_qrda1Query: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    preferred_language: t.Optional(t.String({ title: 'preferred_language', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
    race: t.Optional(t.String({ title: 'race', description: '' })),
    chart_id: t.Optional(t.String({ title: 'chart_id', description: '' })),
    email: t.Optional(t.String({ title: 'email', description: '' })),
    ethnicity: t.Optional(t.String({ title: 'ethnicity', description: '' })),
  }),
  patients_summary_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
  }),
  patients_summary_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(PatientSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  patients_summary_createQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
  }),
  patients_summary_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_summary_readQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
  }),
  patients_summary_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_summary_updateQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
  }),
  patients_summary_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_summary_deleteQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
  }),
  patients_summary_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  patients_summary_partial_updateQuery: t.Object({
    first_name: t.Optional(t.String({ title: 'first_name', description: '' })),
    last_name: t.Optional(t.String({ title: 'last_name', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    gender: t.Optional(t.String({ title: 'gender', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    date_of_birth: t.Optional(t.String({ title: 'date_of_birth', description: '' })),
  }),
  prescription_messages_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    parent_message: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'parent_message', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  prescription_messages_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PrescriptionMessageSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  prescription_messages_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  prescription_messages_readQuery: t.Object({
    parent_message: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'parent_message', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  problems_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  problems_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(PatientProblemSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  problems_createQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  problems_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  problems_readQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  problems_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  problems_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  problems_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  problems_partial_updateQuery: t.Object({
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  procedures_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    mu_date: t.Optional(t.String({ title: 'mu_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    mu_date_range: t.Optional(t.String({ title: 'mu_date_range', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  procedures_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(BillingLineItemSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  procedures_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  procedures_readQuery: t.Object({
    mu_date: t.Optional(t.String({ title: 'mu_date', description: '' })),
    patient: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'patient', description: '' }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
    mu_date_range: t.Optional(t.String({ title: 'mu_date_range', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    service_date: t.Optional(t.String({ title: 'service_date', description: '' })),
  }),
  reminder_profiles_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  reminder_profiles_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(ReminderProfileSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  reminder_profiles_createQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  reminder_profiles_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  reminder_profiles_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  reminder_profiles_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  reminder_profiles_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  reminder_profiles_deleteParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  reminder_profiles_deleteQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  reminder_profiles_partial_updateParams: t.Object({
    id: t.String({ title: '', description: '' }),
  }),
  reminder_profiles_partial_updateQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  sublabs_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
  }),
  sublabs_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(LabVendorLocationSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  sublabs_readParams: t.Object({
    id: t.Integer({
      maximum: 9007199254740991,
      title: 'ID',
      description: 'A unique integer value identifying this lab vendor location.',
    }),
  }),
  sublabs_updateParams: t.Object({
    id: t.Integer({
      maximum: 9007199254740991,
      title: 'ID',
      description: 'A unique integer value identifying this lab vendor location.',
    }),
  }),
  sublabs_deleteParams: t.Object({
    id: t.Integer({
      maximum: 9007199254740991,
      title: 'ID',
      description: 'A unique integer value identifying this lab vendor location.',
    }),
  }),
  sublabs_partial_updateParams: t.Object({
    id: t.Integer({
      maximum: 9007199254740991,
      title: 'ID',
      description: 'A unique integer value identifying this lab vendor location.',
    }),
  }),
  task_categories_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_categories_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(TaskCategorySchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  task_categories_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_categories_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_categories_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_categories_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_categories_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_categories_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_categories_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_notes_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    task: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'task', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_notes_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(TaskNoteSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  task_notes_createQuery: t.Object({
    task: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'task', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_notes_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_notes_readQuery: t.Object({
    task: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'task', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_notes_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_notes_updateQuery: t.Object({
    task: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'task', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_notes_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_notes_partial_updateQuery: t.Object({
    task: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'task', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_statuses_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_statuses_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(TaskStatusSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  task_statuses_createQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_statuses_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_statuses_readQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_statuses_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_statuses_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_statuses_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_statuses_partial_updateQuery: t.Object({
    since: t.Optional(t.String({ title: 'since', description: '' })),
  }),
  task_templates_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
  }),
  task_templates_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(TaskTemplateSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  task_templates_createQuery: t.Object({
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
  }),
  task_templates_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_templates_readQuery: t.Object({
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
  }),
  task_templates_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_templates_updateQuery: t.Object({
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
  }),
  task_templates_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  task_templates_partial_updateQuery: t.Object({
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
  }),
  tasks_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
    due_at_date: t.Optional(t.String({ title: 'due_at_date', description: '' })),
    due_at_unknown: t.Optional(t.String({ title: 'due_at_unknown', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    due_at_since: t.Optional(t.String({ title: 'due_at_since', description: '' })),
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    due_at_range: t.Optional(t.String({ title: 'due_at_range', description: '' })),
  }),
  tasks_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(TaskSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  tasks_createQuery: t.Object({
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
    due_at_date: t.Optional(t.String({ title: 'due_at_date', description: '' })),
    due_at_unknown: t.Optional(t.String({ title: 'due_at_unknown', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    due_at_since: t.Optional(t.String({ title: 'due_at_since', description: '' })),
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    due_at_range: t.Optional(t.String({ title: 'due_at_range', description: '' })),
  }),
  tasks_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  tasks_readQuery: t.Object({
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
    due_at_date: t.Optional(t.String({ title: 'due_at_date', description: '' })),
    due_at_unknown: t.Optional(t.String({ title: 'due_at_unknown', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    due_at_since: t.Optional(t.String({ title: 'due_at_since', description: '' })),
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    due_at_range: t.Optional(t.String({ title: 'due_at_range', description: '' })),
  }),
  tasks_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  tasks_updateQuery: t.Object({
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
    due_at_date: t.Optional(t.String({ title: 'due_at_date', description: '' })),
    due_at_unknown: t.Optional(t.String({ title: 'due_at_unknown', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    due_at_since: t.Optional(t.String({ title: 'due_at_since', description: '' })),
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    due_at_range: t.Optional(t.String({ title: 'due_at_range', description: '' })),
  }),
  tasks_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  tasks_partial_updateQuery: t.Object({
    status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'status', description: '' })),
    category: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'category', description: '' }),
    ),
    due_at_date: t.Optional(t.String({ title: 'due_at_date', description: '' })),
    due_at_unknown: t.Optional(t.String({ title: 'due_at_unknown', description: '' })),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    due_at_since: t.Optional(t.String({ title: 'due_at_since', description: '' })),
    assignee_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_user', description: '' }),
    ),
    assignee_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'assignee_group', description: '' }),
    ),
    due_at_range: t.Optional(t.String({ title: 'due_at_range', description: '' })),
  }),
  transactions_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    line_item: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'line_item', description: '' }),
    ),
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  transactions_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(LineItemTransactionSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  transactions_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  transactions_readQuery: t.Object({
    line_item: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'line_item', description: '' }),
    ),
    posted_date: t.Optional(t.String({ title: 'posted_date', description: '' })),
    appointment: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'appointment', description: '' }),
    ),
    since: t.Optional(t.String({ title: 'since', description: '' })),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  user_groups_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  user_groups_listResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(UserProfilesGroupSchema, { title: 'data', description: 'result data' }),
      ),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  user_groups_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  user_groups_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  users_listQuery: t.Object({
    cursor: t.Optional(t.String({ title: 'Cursor', description: 'The pagination cursor value.' })),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page size',
        description: 'Number of results to return per page.',
      }),
    ),
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
  users_listResponse200: t.Object(
    {
      data: t.Optional(t.Array(UserProfileSchema, { title: 'data', description: 'result data' })),
      next: t.Optional(t.String({ title: 'next', description: 'Next Paginated page' })),
      previous: t.Optional(t.String({ title: 'previous', description: 'Previous paginated page' })),
    },
    { title: '', description: 'Paginated Result' },
  ),
  users_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  users_readQuery: t.Object({
    doctor: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'doctor', description: '' })),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
