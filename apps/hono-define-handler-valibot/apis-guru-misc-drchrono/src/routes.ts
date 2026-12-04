import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppointmentSchema = v.object({
  allow_overlapping: v.optional(v.pipe(v.boolean(), v.description('Bypass overlap check.'))),
  appt_is_break: v.optional(v.pipe(v.boolean(), v.description(''))),
  base_recurring_appointment: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of base appointment of a recurrign series'),
      v.metadata({ readOnly: true }),
    ),
  ),
  billing_notes: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              created_by: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of the billing note'),
                v.metadata({ readOnly: true }),
              ),
              text: v.pipe(v.string(), v.description('Content of the note')),
            }),
          ),
          v.description('Structure of a billing note'),
        ),
      ),
      v.description(
        'Billing notes of the appointment. For writing, check `/api/claim_billing_notes`',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  billing_provider: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  billing_status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Should be one of `Auto Accident Claim`, `Balance Due`, `Bill Insurance`, `Bill Secondary Insurance`, `Durable Medical Equipment Claim`, `Internal Review`, `Paid In Full`, `Settled`, `Worker's Comp Claim` or one of the custom billing status",
      ),
    ),
  ),
  clinical_note: v.optional(
    v.pipe(
      v.partial(
        v.object({
          locked: v.pipe(v.boolean(), v.description('')),
          pdf: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
          updated_at: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description('Associated clinical note object'),
    ),
  ),
  cloned_from: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the original appointment which this appointment cloned from. Will be null if the appointment is not cloned.',
      ),
    ),
  ),
  color: v.optional(v.pipe(v.string(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  custom_fields: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              field_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              field_value: v.pipe(v.string(), v.description('')),
              updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description('Custom appointment fields'),
    ),
  ),
  custom_vitals: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              value: v.pipe(v.string(), v.description('')),
              vital_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description('Custom vitals associated with this appointment.'),
    ),
  ),
  deleted_flag: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the appointmetn is deleted.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('Doctor ID')),
  duration: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Length of the appointment in minutes. Optional if `profile` is provided.'),
    ),
  ),
  exam_room: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Index of the exam room that this appointment occurs in. See `/api/offices`'),
  ),
  extended_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The most recent update time among appointment itself, its vitals and its custom vitals',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  first_billed_date: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  icd10_codes: v.optional(
    v.pipe(v.array(v.pipe(v.string(), v.description(''))), v.description('')),
  ),
  icd9_codes: v.optional(v.pipe(v.array(v.pipe(v.string(), v.description(''))), v.description(''))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier. Usually numeric, but not always'),
      v.metadata({ readOnly: true }),
    ),
  ),
  ins1_status: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Incomplete Information',
        'In Process Emdeon',
        'Rejected Emdeon',
        'Rejected Jopari',
        'In Process Payor',
        'Rejected Waystar Professional',
        'Rejected Waystar Institutional',
        'In Process Payer',
        'Payer Acknowledged',
        'Rejected Payor',
        'Rejected Payer',
        'Paid in Full',
        'Partially Paid',
        'Coordination of Benefits',
        'ERA Received',
        'ERA Denied',
        'HCFA Form Faxed',
      ]),
      v.description('Billing status of primary insurer'),
      v.metadata({ readOnly: true }),
    ),
  ),
  ins2_status: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Incomplete Information',
        'In Process Emdeon',
        'Rejected Emdeon',
        'Rejected Jopari',
        'In Process Payor',
        'Rejected Waystar Professional',
        'Rejected Waystar Institutional',
        'In Process Payer',
        'Payer Acknowledged',
        'Rejected Payor',
        'Rejected Payer',
        'Paid in Full',
        'Partially Paid',
        'Coordination of Benefits',
        'ERA Received',
        'ERA Denied',
        'HCFA Form Faxed',
      ]),
      v.description('Billing status of secondary insurer'),
      v.metadata({ readOnly: true }),
    ),
  ),
  is_virtual_base: v.optional(
    v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true })),
  ),
  is_walk_in: v.optional(
    v.pipe(v.boolean(), v.description('Whether the appointment is a walk-in appointment')),
  ),
  last_billed_date: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  notes: v.optional(v.pipe(v.string(), v.description(''))),
  office: v.pipe(v.pipe(v.number(), v.integer()), v.description('Office ID')),
  patient: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("ID of this appointment's patient. Breaks have a null patient field."),
  ),
  primary_insurance_id_number: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  primary_insurer_name: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  primary_insurer_payer_id: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  profile: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of an `/api/appointment_profiles` instance. The profile sets default values for `color`, `duration`, and `reason` on creation, which can be overriden by setting these values explicitly.',
      ),
    ),
  ),
  reason: v.optional(v.pipe(v.string(), v.description('Default to `""`'))),
  recurring_appointment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the appointment is a recurring appointment or not'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reminder_profile: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Write-only. ID of an `/api/reminder_profiles` instance. Set this to apply a reminder profile to the appointment. Cannot be applied to an appointment with reminders.',
      ),
    ),
  ),
  reminders: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(''),
                v.metadata({ readOnly: true }),
              ),
              scheduled_time: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              type: v.pipe(v.picklist(['email', 'sms', 'phone', 'auto_call']), v.description('')),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description('Scheduled reminders of the appointment'),
      v.metadata({ readOnly: true }),
    ),
  ),
  scheduled_time: v.pipe(v.string(), v.description('The starting time of the appointment')),
  secondary_insurance_id_number: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  secondary_insurer_name: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  secondary_insurer_payer_id: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  ),
  status: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Arrived',
        'Checked In',
        'Checked In Online',
        'In Room',
        'In Session',
        'Complete',
        'Confirmed',
        'Not Confirmed',
        'Rescheduled',
        'Cancelled',
        'No Show',
      ]),
      v.description(
        'One of ``, `Arrived`, `Checked In`, `In Room`, `Cancelled`, `Complete`, `Confirmed`, `In Session`, `No Show`, `Not Confirmed`, or `Rescheduled`. Or one of the custom statuses.',
      ),
    ),
  ),
  status_transitions: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              appointment: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              datetime: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              from_status: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              to_status: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description(''),
      v.metadata({ readOnly: true }),
    ),
  ),
  supervising_provider: v.optional(
    v.pipe(
      v.string(),
      v.description('Supervising provider of appointment if set.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  vitals: v.optional(
    v.pipe(
      v.partial(
        v.object({
          blood_pressure_1: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          blood_pressure_2: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          bmi: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
          head_circumference: v.pipe(v.number(), v.description('')),
          head_circumference_units: v.pipe(v.string(), v.description('')),
          height: v.pipe(v.number(), v.description('')),
          height_units: v.pipe(v.string(), v.description('')),
          oxygen_saturation: v.pipe(v.number(), v.description('')),
          pain: v.pipe(v.string(), v.description('1-10 pain scale.')),
          pulse: v.pipe(v.pipe(v.number(), v.integer()), v.description('Beats per minute.')),
          respiratory_rate: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Breathes per minute.'),
          ),
          smoking_status: v.pipe(
            v.picklist([
              'blank',
              '449868002',
              '428041000124106',
              '8517006',
              '266919005',
              '77176002',
              '266927001',
              '428071000124103',
              '428061000124105',
            ]),
            v.description(''),
          ),
          temperature: v.pipe(v.number(), v.description('')),
          temperature_units: v.pipe(v.string(), v.description('')),
          weight: v.pipe(v.number(), v.description('')),
          weight_units: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description('Clinical vitals associated with the appointment'),
    ),
  ),
})

export type Appointment = v.InferOutput<typeof AppointmentSchema>

export const AppointmentProfileSchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates that the object has been soft-deleted and should not be used'),
        v.metadata({ readOnly: true }),
      ),
    ),
    color: v.pipe(v.string(), v.description('')),
    doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
    duration: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Length of an appointment in minutes')),
    ),
    id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    ),
    name: v.pipe(v.string(), v.description('')),
    online_scheduling: v.pipe(
      v.boolean(),
      v.description('Whether this profile should be available for online scheduling'),
    ),
    reason: v.optional(v.pipe(v.string(), v.description(''))),
    sort_order: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Override the usual ordering ordering of appointments in the patient's appointments page. Lower values are shown at the top",
        ),
      ),
    ),
  }),
  v.description(
    'Appointment profiles are for common kinds of appointments a doctor might have, such as "physical exam", which have a standard duration and should show up as the same color on the calendar.',
  ),
)

export type AppointmentProfile = v.InferOutput<typeof AppointmentProfileSchema>

export const AppointmentTemplateSchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicats that the object has been soft-deleted and should not be used'),
        v.metadata({ readOnly: true }),
      ),
    ),
    date_end: v.optional(v.pipe(v.string(), v.description(''))),
    date_start: v.optional(v.pipe(v.string(), v.description(''))),
    duration: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Length of an appointment in minutes')),
    ),
    exam_room: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('**1-based** index for the exam room'),
    ),
    id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    ),
    office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
    open_slots: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                end: v.pipe(v.string(), v.description('')),
                start: v.pipe(v.string(), v.description('')),
              }),
            ),
            v.description(''),
          ),
        ),
        v.description(
          'Array of time intervals during which the template is available. Only computed if the available and verbose query parameters are passed. Note that only slots long enough to fit an appointment with the corresponding profile are included.',
        ),
      ),
    ),
    profile: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the appointment profile to default to'),
    ),
    scheduled_time: v.pipe(v.string(), v.description('')),
    week_days: v.pipe(
      v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      v.description('Array of integers that indicate week days (`0` = Monday, ..., `6` = Sunday)'),
    ),
  }),
  v.description(
    'Appointment templates are blocks of time during which a doctor usually sees appointments with the same profile. These may have a longer duration then the corresponding profile, in which case they may allow multiple appointments to be booked during that period.',
  ),
)

export type AppointmentTemplate = v.InferOutput<typeof AppointmentTemplateSchema>

export const BillingLineItemSchema = v.object({
  adjustment: v.optional(
    v.pipe(
      v.number(),
      v.description('Adjustment from total billed'),
      v.metadata({ readOnly: true }),
    ),
  ),
  allowed: v.optional(
    v.pipe(
      v.number(),
      v.description('Amount allowed by insurance'),
      v.metadata({ readOnly: true }),
    ),
  ),
  appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('Appointment ID')),
  balance_ins: v.optional(v.pipe(v.number(), v.description('Insurance balance'))),
  balance_pt: v.optional(
    v.pipe(v.number(), v.description('Patient balance'), v.metadata({ readOnly: true })),
  ),
  balance_total: v.optional(
    v.pipe(v.string(), v.description('Total balance'), v.metadata({ readOnly: true })),
  ),
  billed: v.optional(
    v.pipe(v.number(), v.description('Total billed'), v.metadata({ readOnly: true })),
  ),
  billing_status: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Incomplete Information',
        'In Process Emdeon',
        'In Process iHCFA',
        'In Process Gateway',
        'In Process Jopari',
        'In Process Waystar',
        'Rejected Emdeon',
        'Rejected iHCFA',
        'Rejected Gateway',
        'Rejected Jopari',
        'Rejected Waystar',
        'In Process Payer',
        'Payer Acknowledged',
        'Rejected Payer',
        'Paid in Full',
        'Partially Paid',
        'Coordination of Benefits',
        'ERA Received',
        'ERA Denied',
      ]),
      v.description(
        'One of `""`, `"Incomplete Information"`, `"In Process Emdeon"`, `"In Process iHCFA"`, `"In Process Gateway"`, `"Rejected Emdeon"`, `"Rejected iHCFA"`, `"Rejected Gateway"`, `"In Process Payer"`, `"Payer Acknowledged"`, `"Rejected Payer"`, `"Paid in Full"`,  `"Partially Paid"`,  `"Coordination of Benefits"`,  `"ERA Received"`,  `"ERA Denied"`',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  code: v.pipe(v.string(), v.description('')),
  denied_flag: v.optional(v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true }))),
  description: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  diagnosis_pointers: v.pipe(
    v.array(v.pipe(v.string(), v.description('String representation of an integer or ICD code'))),
    v.description('List of 4 diagnosis pointers'),
  ),
  doctor: v.optional(
    v.pipe(v.string(), v.description('Doctor ID'), v.metadata({ readOnly: true })),
  ),
  expected_reimbursement: v.optional(
    v.pipe(v.number(), v.description(''), v.metadata({ readOnly: true })),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  ins1_paid: v.optional(
    v.pipe(
      v.number(),
      v.description("Amount paid by patient's primary insurer"),
      v.metadata({ readOnly: true }),
    ),
  ),
  ins2_paid: v.optional(
    v.pipe(
      v.number(),
      v.description("Amount paid by patient's secondary insurer"),
      v.metadata({ readOnly: true }),
    ),
  ),
  ins3_paid: v.optional(
    v.pipe(
      v.number(),
      v.description("Amount paid by patinet's tertiary insurer"),
      v.metadata({ readOnly: true }),
    ),
  ),
  ins_total: v.optional(
    v.pipe(
      v.string(),
      v.description("Total amount paid by patient's insurers"),
      v.metadata({ readOnly: true }),
    ),
  ),
  insurance_status: v.optional(
    v.pipe(
      v.string(),
      v.description('This corresponds to the "Status/Adj Type" from billing detail screen'),
      v.metadata({ readOnly: true }),
    ),
  ),
  modifiers: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('String representation of modifier'))),
      v.description('List of 4 code modifiers'),
    ),
  ),
  paid_total: v.optional(
    v.pipe(v.string(), v.description('Total amount paid'), v.metadata({ readOnly: true })),
  ),
  patient: v.optional(
    v.pipe(v.string(), v.description('Patient ID'), v.metadata({ readOnly: true })),
  ),
  posted_date: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  price: v.optional(v.pipe(v.number(), v.description('Price of procedure'))),
  procedure_type: v.pipe(
    v.picklist(['C', 'H', 'U', 'S']),
    v.description(
      'One of `"CPT(C)"`, `"HCPCS(H)"`, `"Custom(U)"`, use 1 character identifier when using `POST`',
    ),
  ),
  pt_paid: v.optional(v.pipe(v.number(), v.description('Amount paid by patient'))),
  quantity: v.optional(v.pipe(v.number(), v.description(''))),
  service_date: v.optional(
    v.pipe(
      v.string(),
      v.description('Date on which the service was rendered'),
      v.metadata({ readOnly: true }),
    ),
  ),
  units: v.optional(v.pipe(v.string(), v.description('Default to "UN"'))),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type BillingLineItem = v.InferOutput<typeof BillingLineItemSchema>

export const BillingProfileSchema = v.partial(
  v.object({
    archived: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true })),
    cpt_codes: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('')),
              diagnosis_pointers_icd10: v.pipe(
                v.array(v.pipe(v.string(), v.description(''))),
                v.description('ICD10 codes represented in strings'),
              ),
              diagnosis_pointers_icd9: v.pipe(
                v.array(v.pipe(v.string(), v.description(''))),
                v.description('ICD9 codes represented in strings'),
              ),
              modifiers: v.pipe(
                v.array(v.pipe(v.string(), v.description(''))),
                v.description('Modifiers represented in strings'),
              ),
              ndc_code: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ndc_package_code: v.pipe(v.string(), v.description('')),
                        quantity: v.pipe(v.string(), v.description('')),
                        units: v.pipe(
                          v.picklist(['F2', 'GR', 'ME', 'ML', 'UN']),
                          v.description(
                            'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
                          ),
                        ),
                      }),
                    ),
                    v.description('NDC code object'),
                  ),
                ),
                v.description('Array of NDC Code objects'),
              ),
              price: v.pipe(
                v.string(),
                v.description('This field is represented in string format'),
              ),
              quantity: v.pipe(
                v.string(),
                v.description('This field is represented in string format'),
              ),
            }),
          ),
          v.description('CPT Code object'),
        ),
      ),
      v.description('Array of CPT Code objects'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    custom_procedure_codes: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('')),
              price: v.pipe(
                v.string(),
                v.description('This field is represented in string format'),
              ),
              quantity: v.pipe(
                v.string(),
                v.description('This field is represented in string format'),
              ),
            }),
          ),
          v.description('Custom procedure code object'),
        ),
      ),
      v.description('Array of custom procedure code objects'),
      v.metadata({ readOnly: true }),
    ),
    doctor: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    hcpcs_codes: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('')),
              diagnosis_pointers_icd10: v.pipe(
                v.array(v.pipe(v.string(), v.description('ICD Code in string format'))),
                v.description('ICD10 codes represented in array of strings'),
              ),
              diagnosis_pointers_icd9: v.pipe(
                v.array(v.pipe(v.string(), v.description('ICD9 Code in string format'))),
                v.description('ICD9 codes represented in array of strings'),
              ),
              modifiers: v.pipe(
                v.array(v.pipe(v.string(), v.description('Modifier in string format'))),
                v.description('Modifiers represented in array of strings'),
              ),
              ndc_code: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ndc_package_code: v.pipe(v.string(), v.description('')),
                        quantity: v.pipe(v.string(), v.description('')),
                        units: v.pipe(
                          v.picklist(['F2', 'GR', 'ME', 'ML', 'UN']),
                          v.description(
                            'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
                          ),
                        ),
                      }),
                    ),
                    v.description('NDC code object'),
                  ),
                ),
                v.description('Array of NDC Code objects'),
              ),
              price: v.pipe(
                v.string(),
                v.description('This field is represented in string format'),
              ),
              quantity: v.pipe(
                v.string(),
                v.description('This field is represented in string format'),
              ),
            }),
          ),
          v.description('HCPCS code object'),
        ),
      ),
      v.description('Array of HCPCS Code objects'),
      v.metadata({ readOnly: true }),
    ),
    icd10_codes: v.pipe(
      v.array(v.pipe(v.string(), v.description('ICD10 Code in string format'))),
      v.description('ICD10 Codes represented in string format'),
      v.metadata({ readOnly: true }),
    ),
    icd9_codes: v.pipe(
      v.array(v.pipe(v.string(), v.description('ICD9 Code in string format'))),
      v.description('ICD9 Codes represented in string format'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.description('')),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type BillingProfile = v.InferOutput<typeof BillingProfileSchema>

export const CarePlanSchema = v.partial(
  v.object({
    appointment: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    code: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    code_system: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    description: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    instructions: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    patient: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    plan_type: v.pipe(
      v.picklist(['1', '2', '3', '4', '5', '6']),
      v.description(
        'Can be one of the following: `1`(Goal), `2`(Patient education), `3`(Patient decision aid), `4`(Patient clinical instruction), `5`(Referral to other doctor), `6`(Health concerns)',
      ),
      v.metadata({ readOnly: true }),
    ),
    scheduled_date: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    title: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type CarePlan = v.InferOutput<typeof CarePlanSchema>

export const CareTeamMemberSchema = v.partial(
  v.object({
    appointment: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    patient: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    user: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type CareTeamMember = v.InferOutput<typeof CareTeamMemberSchema>

export const CashPaymentSchema = v.object({
  amount: v.optional(
    v.pipe(v.number(), v.description('Amount of cash for this payment, cannot be zero')),
  ),
  appointment: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('If this is absent, the apponitment will be inferred from line item'),
    ),
  ),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  created_by: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  line_item: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  notes: v.optional(v.pipe(v.string(), v.description(''))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  payment_method: v.optional(
    v.pipe(
      v.picklist([
        'CASH',
        'CHCK',
        'DBIT',
        'CRDT',
        'AMEX',
        'VISA',
        'MSTR',
        'DISC',
        'SQR1',
        'SQRE',
        'PTPA',
        'ONPT',
        'OTHR',
      ]),
      v.description(
        '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
      ),
    ),
  ),
  payment_transaction_type: v.optional(
    v.pipe(
      v.picklist(['', 'REF', 'COR', 'COPAY', 'COINSR', 'OTHR']),
      v.description(
        '`"" for Credit, "REF" for Refund, "COR" for Correction, "COPAY" for Copay, "COINSR" for Coinsurance, "OTHR" for Other`',
      ),
    ),
  ),
  posted_date: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  received_date: v.optional(v.pipe(v.string(), v.description(''))),
  trace_number: v.optional(v.pipe(v.string(), v.description(''))),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type CashPayment = v.InferOutput<typeof CashPaymentSchema>

export const CashPaymentLogSchema = v.partial(
  v.object({
    action: v.pipe(
      v.picklist(['C', 'U', 'D', 'F', 'A']),
      v.description('`C`(Create), `U`(Update), `D`(Delete), `F`(Fill), `A`(Autofill)'),
    ),
    amount: v.pipe(v.number(), v.description('')),
    appointment: v.pipe(
      v.string(),
      v.description('ID of appointment associated with the payment'),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(
      v.string(),
      v.description('ID of user who created the payment'),
      v.metadata({ readOnly: true }),
    ),
    doctor: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    patient: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    payment_method: v.pipe(
      v.picklist([
        'CASH',
        'CHCK',
        'DBIT',
        'CRDT',
        'AMEX',
        'VISA',
        'MSTR',
        'DISC',
        'SQR1',
        'SQRE',
        'PTPA',
        'ONPT',
        'OTHR',
      ]),
      v.description(
        '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
      ),
    ),
    source: v.pipe(v.string(), v.description('')),
    updated_at: v.pipe(v.string(), v.description('')),
  }),
)

export type CashPaymentLog = v.InferOutput<typeof CashPaymentLogSchema>

export const ClaimBillingNotesSchema = v.object({
  appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  created_by: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of `/users` when created the note'),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  text: v.optional(v.pipe(v.string(), v.description(''))),
})

export type ClaimBillingNotes = v.InferOutput<typeof ClaimBillingNotesSchema>

export const ClinicalNoteSchema = v.partial(
  v.object({
    appointment: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    archived: v.pipe(v.boolean(), v.description('')),
    clinical_note_sections: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              clinical_note_template: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              name: v.pipe(v.string(), v.description('')),
              values: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        clinical_note_field: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(''),
                        ),
                        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                        value: v.pipe(v.string(), v.description('')),
                      }),
                    ),
                    v.description(''),
                  ),
                ),
                v.description(''),
              ),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description(''),
    ),
    patient: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type ClinicalNote = v.InferOutput<typeof ClinicalNoteSchema>

export const ConsentFormSchema = v.object({
  archived: v.optional(v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true }))),
  assign_by_default: v.pipe(
    v.boolean(),
    v.description('If true, consent form will always be automatically assigned to appointments'),
  ),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  is_mandatory: v.pipe(
    v.boolean(),
    v.description('If true, consent form must be signed prior to appointment check in'),
  ),
  order: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The order of consent forms that will show in management screen'),
      v.metadata({ readOnly: true }),
    ),
  ),
  title: v.pipe(v.string(), v.description('')),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  uri: v.pipe(
    v.string(),
    v.description('Files are passed using `multipart/form-data` encoding, but returned as URLs.'),
  ),
})

export type ConsentForm = v.InferOutput<typeof ConsentFormSchema>

export const CoverageSchema = v.partial(
  v.object({
    appointment: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    cob_level: v.pipe(
      v.string(),
      v.description(
        'The level of insurance the eligibility check was run on. Can be one of the following: `Primary Insurance` or `Secondary Insurance`',
      ),
      v.metadata({ readOnly: true }),
    ),
    coverage_details: v.pipe(
      v.string(),
      v.description(
        'A variable size object containing the details of the eligibility check, if returned by the clearinghouse that ran the eligibility check',
      ),
      v.metadata({ readOnly: true }),
    ),
    coverage_subscriber: v.pipe(
      v.string(),
      v.description(
        'A variable size object containing subscriber information, if returned by the clearinghouse that ran the eligibility check',
      ),
      v.metadata({ readOnly: true }),
    ),
    eligibility: v.pipe(
      v.string(),
      v.description(
        "\nValue | Description\n--- | ----\n`'1'` | Active Coverage\n`'2'` | Active - Full Risk Capitation\n`'3'` | Active - Services Capitated\n`'4'` | Active - Services Capitated to Primary Care Physician\n`'5'` | Active - Pending Investigation\n`'6'` | Inactive\n`'7'` | Inactive - Pending Eligibility Update\n`'8'` | Inactive - Pending Investigation\n`'A'` | Co-Insurance\n`'B'` | Co-Payment\n`'C'` | Deductible\n`'CB'` | Coverage Basis\n`'D'` | Benefit Description\n`'E'` | Exclusions\n`'F'` | Limitations\n`'G'` | Out of Pocket (Stop Loss)\n`'H'` | Unlimited\n`'I'` | Non-Covered\n`'J'` | Cost Containment\n`'K'` | Reserve\n`'L'` | Primary Care Provider\n`'M'` | Pre-existing Condition\n`'MC'` | Managed Care Coordinator\n`'N'` | Services Restricted to Following Provider\n`'O'` | Not Deemed a Medical Necessity\n`'P'` | Benefit Disclaimer\n`'Q'` | Second Surgical Opinion Required\n`'R'` | Other or Additional Payor\n`'S'` | Prior Year(s) History\n`'T'` | Card(s) Reported Lost/Stolen\n`'U'` | Contact Following Entity for Eligibility or Benefit Information\n`'V'` | Cannot Process\n`'W'` | Other Source of Data\n`'X'` | Health Care Facility\n`'Y'` | Spend Down\n",
      ),
    ),
    patient: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    payer_name: v.pipe(
      v.string(),
      v.description(
        'The name of the payer as returned by the clearinghouse that ran the eligibility check',
      ),
    ),
    query_date: v.pipe(
      v.string(),
      v.description('The time at which the request was made'),
      v.metadata({ readOnly: true }),
    ),
    request_service_type: v.pipe(
      v.picklist([
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        '11',
        '12',
        '13',
        '14',
        '15',
        '16',
        '17',
        '18',
        '19',
        '20',
        '21',
        '22',
        '23',
        '24',
        '25',
        '26',
        '27',
        '28',
        '30',
        '32',
        '33',
        '34',
        '35',
        '36',
        '37',
        '38',
        '39',
        '40',
        '41',
        '42',
        '43',
        '44',
        '45',
        '46',
        '47',
        '48',
        '49',
        '50',
        '51',
        '52',
        '53',
        '54',
        '55',
        '56',
        '57',
        '58',
        '59',
        '60',
        '61',
        '62',
        '63',
        '64',
        '65',
        '66',
        '67',
        '68',
        '69',
        '70',
        '71',
        '72',
        '73',
        '74',
        '75',
        '76',
        '77',
        '78',
        '79',
        '80',
        '81',
        '82',
        '83',
        '84',
        '85',
        '86',
        '87',
        '88',
        '89',
        '90',
        '91',
        '92',
        '93',
        '94',
        '95',
        '96',
        '97',
        '98',
        '99',
        'A0',
        'A1',
        'A2',
        'A3',
        'A4',
        'A5',
        'A6',
        'A7',
        'A8',
        'A9',
        'AA',
        'AB',
        'AC',
        'AD',
        'AE',
        'AF',
        'AG',
        'AH',
        'AI',
        'AJ',
        'AK',
        'AL',
        'AM',
        'AN',
        'AO',
        'AQ',
        'AR',
        'B1',
        'B2',
        'B3',
        'BA',
        'BB',
        'BC',
        'BD',
        'BE',
        'BF',
        'BG',
        'BH',
        'BI',
        'BJ',
        'BK',
        'BL',
        'BM',
        'BN',
        'BP',
        'BQ',
        'BR',
        'BS',
        'BT',
        'BU',
        'BV',
        'BW',
        'BX',
        'BY',
        'BZ',
        'C1',
        'CA',
        'CB',
        'CC',
        'CD',
        'CE',
        'CF',
        'CG',
        'CH',
        'CI',
        'CJ',
        'CK',
        'CL',
        'CM',
        'CN',
        'CO',
        'CP',
        'CQ',
        'DG',
        'DM',
        'DS',
        'GF',
        'GN',
        'GY',
        'IC',
        'MH',
        'NI',
        'ON',
        'PT',
        'PU',
        'RN',
        'RT',
        'TC',
        'TN',
        'UC',
      ]),
      v.description(
        "\nValue | Description\n--- | ----\n`'1'` | Medical Care\n`'2'` | Surgical\n`'3'` | Consultation\n`'4'` | Diagnostic X-Ray\n`'5'` | Diagnostic Lab\n`'6'` | Radiation Therapy\n`'7'` | Anesthesia\n`'8'` | Surgical Assistance\n`'9'` | Other Medical\n`'10'` | Blood Charges\n`'11'` | Used Durable Medical Equipment\n`'12'` | Durable Medical Equipment Purchase\n`'13'` | Ambulatory Service Center Facility\n`'14'` | Renal Supplies in the Home\n`'15'` | Alternate Method Dialysis\n`'16'` | Chronic Renal Disease (CRD) Equipment\n`'17'` | Pre-Admission Testing\n`'18'` | Durable Medical Equipment Rental\n`'19'` | Pneumonia Vaccine\n`'20'` | Second Surgical Opinion\n`'21'` | Third Surgical Opinion\n`'22'` | Social Work\n`'23'` | Diagnostic Dental\n`'24'` | Periodontics\n`'25'` | Restorative\n`'26'` | Endodontics\n`'27'` | Maxillofacial Prosthetics\n`'28'` | Adjunctive Dental Services\n`'30'` | Health Benefit Plan Coverage\n`'32'` | Plan Waiting Period\n`'33'` | Chiropractic\n`'34'` | Chiropractic Office Visits\n`'35'` | Dental Care\n`'36'` | Dental Crowns\n`'37'` | Dental Accident\n`'38'` | Orthodontics\n`'39'` | Prosthodontics\n`'40'` | Oral Surgery\n`'41'` | Routine (Preventive) Dental\n`'42'` | Home Health Care\n`'43'` | Home Health Prescriptions\n`'44'` | Home Health Visits\n`'45'` | Hospice\n`'46'` | Respite Care\n`'47'` | Hospital\n`'48'` | Hospital - Inpatient\n`'49'` | Hospital - Room and Board\n`'50'` | Hospital - Outpatient\n`'51'` | Hospital - Emergency Accident\n`'52'` | Hospital - Emergency Medical\n`'53'` | Hospital - Ambulatory Surgical\n`'54'` | Long Term Care\n`'55'` | Major Medical\n`'56'` | Medically Related Transportation\n`'57'` | Air Transportation\n`'58'` | Cabulance\n`'59'` | Licensed Ambulance\n`'60'` | General Benefits\n`'61'` | In-vitro Fertilization\n`'62'` | MRI/CAT Scan\n`'63'` | Donor Procedures\n`'64'` | Acupuncture\n`'65'` | Newborn Care\n`'66'` | Pathology\n`'67'` | Smoking Cessation\n`'68'` | Well Baby Care\n`'69'` | Maternity\n`'70'` | Transplants\n`'71'` | Audiology Exam\n`'72'` | Inhalation Therapy\n`'73'` | Diagnostic Medical\n`'74'` | Private Duty Nursing\n`'75'` | Prosthetic Device\n`'76'` | Dialysis\n`'77'` | Otological Exam\n`'78'` | Chemotherapy\n`'79'` | Allergy Testing\n`'80'` | Immunizations\n`'81'` | Routine Physical\n`'82'` | Family Planning\n`'83'` | Infertility\n`'84'` | Abortion\n`'85'` | AIDS\n`'86'` | Emergency Services\n`'87'` | Cancer\n`'88'` | Pharmacy\n`'89'` | Free Standing Prescription Drug\n`'90'` | Mail Order Prescription Drug\n`'91'` | Brand Name Prescription Drug\n`'92'` | Generic Prescription Drug\n`'93'` | Podiatry\n`'94'` | Podiatry - Office Visits\n`'95'` | Podiatry - Nursing Home Visits\n`'96'` | Professional (Physician)\n`'97'` | Anesthesiologist\n`'98'` | Professional (Physician) Visit - Office\n`'99'` | Professional (Physician) Visit - Inpatient\n`'A0'` | Professional (Physician) Visit - Outpatient\n`'A1'` | Professional (Physician) Visit - Nursing Home\n`'A2'` | Professional (Physician) Visit - Skilled Nursing Facility\n`'A3'` | Professional (Physician) Visit - Home\n`'A4'` | Psychiatric\n`'A5'` | Psychiatric - Room and Board\n`'A6'` | Psychotherapy\n`'A7'` | Psychiatric - Inpatient\n`'A8'` | Psychiatric - Outpatient\n`'A9'` | Rehabilitation\n`'AA'` | Rehabilitation - Room and Board\n`'AB'` | Rehabilitation - Inpatient\n`'AC'` | Rehabilitation - Outpatient\n`'AD'` | Occupational Therapy\n`'AE'` | Physical Medicine\n`'AF'` | Speech Therapy\n`'AG'` | Skilled Nursing Care\n`'AH'` | Skilled Nursing Care - Room and Board\n`'AI'` | Substance Abuse\n`'AJ'` | Alcoholism\n`'AK'` | Drug Addiction\n`'AL'` | Vision (Optometry)\n`'AM'` | Frames\n`'AN'` | Routine Exam\n`'AO'` | Lenses\n`'AQ'` | Nonmedically Necessary Physical\n`'AR'` | Experimental Drug Therapy\n`'B1'` | Burn Care\n`'B2'` | Brand Name Prescription Drug - Formulary\n`'B3'` | Brand Name Prescription Drug - Non-Formulary\n`'BA'` | Independent Medical Evaluation\n`'BB'` | Partial Hospitalization (Psychiatric)\n`'BC'` | Day Care (Psychiatric)\n`'BD'` | Cognitive Therapy\n`'BE'` | Massage Therapy\n`'BF'` | Pulmonary Rehabilitation\n`'BG'` | Cardiac Rehabilitation\n`'BH'` | Pediatric\n`'BI'` | Nursery\n`'BJ'` | Skin\n`'BK'` | Orthopedic\n`'BL'` | Cardiac\n`'BM'` | Lymphatic\n`'BN'` | Gastrointestinal\n`'BP'` | Endocrine\n`'BQ'` | Neurology\n`'BR'` | Eye\n`'BS'` | Invasive Procedures\n`'BT'` | Gynecological\n`'BU'` | Obstetrical\n`'BV'` | Obstetrical/Gynecological\n`'BW'` | Mail Order Prescription Drug: Brand Name\n`'BX'` | Mail Order Prescription Drug: Generic\n`'BY'` | Physician Visit - Office: Sick\n`'BZ'` | Physician Visit - Office: Well\n`'C1'` | Coronary Care\n`'CA'` | Private Duty Nursing - Inpatient\n`'CB'` | Private Duty Nursing - Home\n`'CC'` | Surgical Benefits - Professional (Physician)\n`'CD'` | Surgical Benefits - Facility\n`'CE'` | Mental Health Provider - Inpatient\n`'CF'` | Mental Health Provider - Outpatient\n`'CG'` | Mental Health Facility - Inpatient\n`'CH'` | Mental Health Facility - Outpatient\n`'CI'` | Substance Abuse Facility - Inpatient\n`'CJ'` | Substance Abuse Facility - Outpatient\n`'CK'` | Screening X-ray\n`'CL'` | Screening laboratory\n`'CM'` | Mammogram, High Risk Patient\n`'CN'` | Mammogram, Low Risk Patient\n`'CO'` | Flu Vaccination\n`'CP'` | Eyewear and Eyewear Accessories\n`'CQ'` | Case Management\n`'DG'` | Dermatology\n`'DM'` | Durable Medical Equipment\n`'DS'` | Diabetic Supplies\n`'GF'` | Generic Prescription Drug - Formulary\n`'GN'` | Generic Prescription Drug - Non-Formulary\n`'GY'` | Allergy\n`'IC'` | Intensive Care\n`'MH'` | Mental Health\n`'NI'` | Neonatal Intensive Care\n`'ON'` | Oncology\n`'PT'` | Physical Therapy\n`'PU'` | Pulmonary\n`'RN'` | Renal\n`'RT'` | Residential Psychiatric Treatment\n`'TC'` | Transitional Care\n`'TN'` | Transitional Nursery Care\n`'UC'` | Urgent Care\n",
      ),
    ),
    service_type_description: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type Coverage = v.InferOutput<typeof CoverageSchema>

export const CustomAppointmentFieldTypeSchema = v.partial(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Indicates that the object has been soft-deleted and should not be used'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    doctor: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    field_desc: v.pipe(v.string(), v.description('Description of the custom field')),
    field_name: v.pipe(v.string(), v.description('')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("displayed order in patient's demographic page"),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type CustomAppointmentFieldType = v.InferOutput<typeof CustomAppointmentFieldTypeSchema>

export const CustomInsurancePlanNameSchema = v.partial(
  v.object({
    archived: v.pipe(v.boolean(), v.description('')),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    doctor: v.pipe(
      v.string(),
      v.description('List custom appointment fields defined by the doctor with the given ID'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    insurance_plan_name: v.pipe(v.string(), v.description('Custom name')),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    user: v.pipe(
      v.string(),
      v.description('User who created the custom insurance plan name'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type CustomInsurancePlanName = v.InferOutput<typeof CustomInsurancePlanNameSchema>

export const CustomPatientFieldTypeSchema = v.object({
  allowed_values: v.optional(
    v.pipe(
      v.string(),
      v.description('Allowed values if needed. Values must be separated by comma `,`'),
    ),
  ),
  archived: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates that the object has been soft-deleted, and should not be used'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.description(''))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('')),
  template_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Custom Patient Demographics with `template_name` set can be inserted into clinical notes via Form Builder. Only letters (a-z or A-Z), numbers (0-9) or underscore(_) are allowed for template name.',
      ),
    ),
  ),
})

export type CustomPatientFieldType = v.InferOutput<typeof CustomPatientFieldTypeSchema>

export const CustomVitalTypeSchema = v.partial(
  v.object({
    allowed_values: v.pipe(
      v.array(v.pipe(v.string(), v.description(''))),
      v.description(
        "If `data_type` is `single_sel`, this is the array of values in the select's dropdown.",
      ),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('Indicates that the object has been soft-deleted and should not be used'),
    ),
    data_type: v.pipe(
      v.picklist(['text', 'number', 'single_sel']),
      v.description('One of `text`, `number`, or `single_sel`'),
    ),
    description: v.pipe(v.string(), v.description('')),
    doctor: v.pipe(
      v.string(),
      v.description('ID of the doctor who created the custom vital'),
      v.metadata({ readOnly: true }),
    ),
    fraction_delimiter: v.pipe(
      v.string(),
      v.description(
        'If `is_fraction_field` is true, this is the character separating the numerator and denominator',
      ),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    is_fraction_field: v.pipe(v.boolean(), v.description('')),
    name: v.pipe(v.string(), v.description('')),
    unit: v.pipe(v.string(), v.description('')),
  }),
)

export type CustomVitalType = v.InferOutput<typeof CustomVitalTypeSchema>

export const DoctorSchema = v.partial(
  v.object({
    cell_phone: v.pipe(v.string(), v.description('')),
    country: v.pipe(
      v.picklist([
        'BD',
        'WF',
        'BF',
        'BG',
        'BA',
        'BB',
        'BE',
        'BL',
        'BM',
        'BN',
        'BO',
        'JP',
        'BI',
        'BJ',
        'BT',
        'JM',
        'BV',
        'JO',
        'WS',
        'BQ',
        'BR',
        'BS',
        'JE',
        'BY',
        'BZ',
        'RU',
        'RW',
        'RS',
        'TL',
        'RE',
        'TM',
        'TJ',
        'RO',
        'TK',
        'GW',
        'GU',
        'GT',
        'GS',
        'GR',
        'GQ',
        'GP',
        'BH',
        'GY',
        'GG',
        'GF',
        'GE',
        'GD',
        'GB',
        'GA',
        'GN',
        'GM',
        'GL',
        'KW',
        'GI',
        'GH',
        'OM',
        'TN',
        'BW',
        'HR',
        'HT',
        'HU',
        'HK',
        'HN',
        'HM',
        'KR',
        'AD',
        'PR',
        'PS',
        'PW',
        'PT',
        'KN',
        'PY',
        'AI',
        'PA',
        'PF',
        'PG',
        'PE',
        'PK',
        'PH',
        'PN',
        'PL',
        'PM',
        'ZM',
        'EH',
        'EE',
        'EG',
        'ZA',
        'EC',
        'AL',
        'AO',
        'KZ',
        'ET',
        'ZW',
        'KY',
        'ES',
        'ER',
        'ME',
        'MD',
        'MG',
        'MF',
        'MA',
        'MC',
        'UZ',
        'MM',
        'ML',
        'MO',
        'MN',
        'MH',
        'MK',
        'MU',
        'MT',
        'MW',
        'MV',
        'MQ',
        'MP',
        'MS',
        'MR',
        'AU',
        'UG',
        'MY',
        'MX',
        'MZ',
        'FR',
        'AW',
        'AF',
        'AX',
        'FI',
        'FJ',
        'FK',
        'FM',
        'FO',
        'NI',
        'NL',
        'NO',
        'NA',
        'VU',
        'NC',
        'NE',
        'NF',
        'NG',
        'NZ',
        'NP',
        'NR',
        'NU',
        'CK',
        'CI',
        'CH',
        'CO',
        'CN',
        'CM',
        'CL',
        'CC',
        'CA',
        'CG',
        'CF',
        'CD',
        'CZ',
        'CY',
        'CX',
        'CR',
        'KP',
        'CW',
        'CV',
        'CU',
        'SZ',
        'SY',
        'SX',
        'KG',
        'KE',
        'SS',
        'SR',
        'KI',
        'KH',
        'SV',
        'KM',
        'ST',
        'SK',
        'SJ',
        'SI',
        'SH',
        'SO',
        'SN',
        'SM',
        'SL',
        'SC',
        'SB',
        'SA',
        'SG',
        'SE',
        'SD',
        'DO',
        'DM',
        'DJ',
        'DK',
        'DE',
        'YE',
        'AT',
        'DZ',
        'US',
        'UY',
        'YT',
        'UM',
        'LB',
        'LC',
        'LA',
        'TV',
        'TW',
        'TT',
        'TR',
        'LK',
        'LI',
        'LV',
        'TO',
        'LT',
        'LU',
        'LR',
        'LS',
        'TH',
        'TF',
        'TG',
        'TD',
        'TC',
        'LY',
        'VA',
        'VC',
        'AE',
        'VE',
        'AG',
        'VG',
        'IQ',
        'VI',
        'IS',
        'IR',
        'AM',
        'IT',
        'VN',
        'AQ',
        'AS',
        'AR',
        'IM',
        'IL',
        'IO',
        'IN',
        'TZ',
        'AZ',
        'IE',
        'ID',
        'UA',
        'QA',
      ]),
      v.description('Two-letter conutry code. Default is `US`'),
    ),
    email: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    first_name: v.pipe(v.string(), v.description('')),
    group_npi_number: v.pipe(v.string(), v.description('')),
    home_phone: v.pipe(v.string(), v.description('')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    is_account_suspended: v.pipe(
      v.boolean(),
      v.description("Indicates the doctor's account is suspended or not"),
    ),
    job_title: v.pipe(
      v.picklist([
        '',
        'Provider/Staff (Private Practice)',
        'Provider/Staff (Hospital)',
        'Patients/Interview Candidate',
        'Educator/Student',
        'API/Developer',
        'Consultant',
        'Other',
      ]),
      v.description(''),
    ),
    last_name: v.pipe(v.string(), v.description('')),
    npi_number: v.pipe(
      v.string(),
      v.description('If both this field and `group_npi_number` are set, prefer this field'),
    ),
    office_phone: v.pipe(v.string(), v.description('')),
    practice_group: v.pipe(
      v.string(),
      v.description(
        'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
      ),
      v.metadata({ readOnly: true }),
    ),
    practice_group_name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    profile_picture: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    specialty: v.pipe(v.string(), v.description('')),
    suffix: v.pipe(v.string(), v.description('')),
    timezone: v.pipe(v.string(), v.description('')),
    website: v.pipe(v.string(), v.description('')),
  }),
)

export type Doctor = v.InferOutput<typeof DoctorSchema>

export const DoctorFeeScheduleSchema = v.partial(
  v.object({
    allowed_amount: v.pipe(
      v.number(),
      v.description('Typical allowed amount for payer. Not used if blank.'),
    ),
    base_price: v.pipe(v.number(), v.description('')),
    billing_description: v.pipe(v.string(), v.description('')),
    cash_price: v.pipe(v.number(), v.description('')),
    code: v.pipe(v.string(), v.description('')),
    code_type: v.pipe(
      v.picklist(['CPT', 'HCPCS', 'Custom', 'ICD9', 'ICD10', 'Revenue']),
      v.description(''),
    ),
    cpt_hcpcs_modifier1: v.pipe(v.string(), v.description('')),
    cpt_hcpcs_modifier2: v.pipe(
      v.picklist([
        '',
        '17',
        '1D',
        '22',
        '23',
        '24',
        '25',
        '26',
        '29',
        '32',
        '33',
        '47',
        '50',
        '51',
        '52',
        '53',
        '54',
        '55',
        '56',
        '57',
        '58',
        '59',
        '62',
        '63',
        '66',
        '73',
        '74',
        '76',
        '77',
        '78',
        '79',
        '80',
        '81',
        '82',
        '83',
        '90',
        '91',
        '92',
        '93',
        '95',
        '96',
        '97',
        '99',
        'A1',
        'A2',
        'A3',
        'A4',
        'A5',
        'A6',
        'A7',
        'A8',
        'A9',
        'AA',
        'AD',
        'AE',
        'AF',
        'AG',
        'AH',
        'AI',
        'AJ',
        'AK',
        'AM',
        'AO',
        'AP',
        'AQ',
        'AR',
        'AS',
        'AT',
        'AU',
        'AV',
        'AW',
        'AX',
        'AY',
        'AZ',
        'BA',
        'BL',
        'BO',
        'BP',
        'BR',
        'BU',
        'CA',
        'CB',
        'CC',
        'CD',
        'CE',
        'CF',
        'CG',
        'CH',
        'CI',
        'CJ',
        'CK',
        'CL',
        'CM',
        'CN',
        'CO',
        'CP',
        'CQ',
        'CR',
        'CS',
        'CT',
        'DA',
        'E1',
        'E2',
        'E3',
        'E4',
        'EA',
        'EB',
        'EC',
        'ED',
        'EE',
        'EJ',
        'EM',
        'EP',
        'ER',
        'ET',
        'EX',
        'EY',
        'F1',
        'F2',
        'F3',
        'F4',
        'F5',
        'F6',
        'F7',
        'F8',
        'F9',
        'FA',
        'FB',
        'FC',
        'FP',
        'FX',
        'FY',
        'G0',
        'G1',
        'G2',
        'G3',
        'G4',
        'G5',
        'G6',
        'G7',
        'G8',
        'G9',
        'GA',
        'GB',
        'GC',
        'GD',
        'GE',
        'GF',
        'GG',
        'GH',
        'GJ',
        'GK',
        'GL',
        'GM',
        'GN',
        'GO',
        'GP',
        'GQ',
        'GR',
        'GS',
        'GT',
        'GU',
        'GV',
        'GW',
        'GX',
        'GY',
        'GZ',
        'H9',
        'HA',
        'HB',
        'HC',
        'HD',
        'HE',
        'HF',
        'HG',
        'HH',
        'HI',
        'HJ',
        'HK',
        'HL',
        'HM',
        'HN',
        'HO',
        'HP',
        'HQ',
        'HR',
        'HS',
        'HT',
        'HU',
        'HV',
        'HW',
        'HX',
        'HY',
        'HZ',
        'J1',
        'J2',
        'J3',
        'J4',
        'JA',
        'JB',
        'JC',
        'JD',
        'JE',
        'JF',
        'JG',
        'JW',
        'K0',
        'K1',
        'K2',
        'K3',
        'K4',
        'KA',
        'KB',
        'KC',
        'KD',
        'KE',
        'KF',
        'KG',
        'KH',
        'KI',
        'KJ',
        'KK',
        'KL',
        'KM',
        'KN',
        'KO',
        'KP',
        'KQ',
        'KR',
        'KS',
        'KT',
        'KU',
        'KV',
        'KW',
        'KX',
        'KY',
        'KZ',
        'L1',
        'LC',
        'LD',
        'LL',
        'LM',
        'LR',
        'LS',
        'LT',
        'M2',
        'ME',
        'MI',
        'MR',
        'MS',
        'NB',
        'NH',
        'NM',
        'NR',
        'NU',
        'P1',
        'P2',
        'P3',
        'P4',
        'P5',
        'P6',
        'PA',
        'PB',
        'PC',
        'PD',
        'PE',
        'PI',
        'PL',
        'PM',
        'PN',
        'PO',
        'PS',
        'PT',
        'Q0',
        'Q1',
        'Q2',
        'Q3',
        'Q4',
        'Q5',
        'Q6',
        'Q7',
        'Q8',
        'Q9',
        'QA',
        'QB',
        'QC',
        'QD',
        'QE',
        'QF',
        'QG',
        'QH',
        'QJ',
        'QK',
        'QL',
        'QM',
        'QN',
        'QP',
        'QQ',
        'QR',
        'QS',
        'QT',
        'QU',
        'QV',
        'QW',
        'QX',
        'QY',
        'QZ',
        'RA',
        'RB',
        'RC',
        'RD',
        'RE',
        'RI',
        'RP',
        'RR',
        'RT',
        'SA',
        'SB',
        'SC',
        'SD',
        'SE',
        'SF',
        'SG',
        'SH',
        'SJ',
        'SK',
        'SL',
        'SM',
        'SN',
        'SP',
        'SQ',
        'SS',
        'ST',
        'SU',
        'SV',
        'SW',
        'SY',
        'SZ',
        'T1',
        'T2',
        'T3',
        'T4',
        'T5',
        'T6',
        'T7',
        'T8',
        'T9',
        'TA',
        'TB',
        'TC',
        'TD',
        'TE',
        'TF',
        'TG',
        'TH',
        'TJ',
        'TK',
        'TL',
        'TM',
        'TN',
        'TP',
        'TQ',
        'TR',
        'TS',
        'TT',
        'TU',
        'TV',
        'TW',
        'TX',
        'U1',
        'U2',
        'U3',
        'U4',
        'U5',
        'U6',
        'U7',
        'U8',
        'U9',
        'UA',
        'UB',
        'UC',
        'UD',
        'UE',
        'UF',
        'UG',
        'UH',
        'UJ',
        'UK',
        'UN',
        'UP',
        'UQ',
        'UR',
        'US',
        'V1',
        'V2',
        'V3',
        'V4',
        'V5',
        'V6',
        'V7',
        'V8',
        'V9',
        'VP',
        'VR',
        'W1',
        'W5',
        'W6',
        'W7',
        'W8',
        'W9',
        'WC',
        'WH',
        'WP',
        'X1',
        'X2',
        'X3',
        'X4',
        'X5',
        'XE',
        'XP',
        'XS',
        'XU',
        'VM',
        'ZA',
        'ZB',
        'ZL',
        'ZS',
        '1P',
        '2P',
        '3P',
        '8P',
      ]),
      v.description(''),
    ),
    cpt_hcpcs_modifier3: v.pipe(
      v.picklist([
        '',
        '17',
        '1D',
        '22',
        '23',
        '24',
        '25',
        '26',
        '29',
        '32',
        '33',
        '47',
        '50',
        '51',
        '52',
        '53',
        '54',
        '55',
        '56',
        '57',
        '58',
        '59',
        '62',
        '63',
        '66',
        '73',
        '74',
        '76',
        '77',
        '78',
        '79',
        '80',
        '81',
        '82',
        '83',
        '90',
        '91',
        '92',
        '93',
        '95',
        '96',
        '97',
        '99',
        'A1',
        'A2',
        'A3',
        'A4',
        'A5',
        'A6',
        'A7',
        'A8',
        'A9',
        'AA',
        'AD',
        'AE',
        'AF',
        'AG',
        'AH',
        'AI',
        'AJ',
        'AK',
        'AM',
        'AO',
        'AP',
        'AQ',
        'AR',
        'AS',
        'AT',
        'AU',
        'AV',
        'AW',
        'AX',
        'AY',
        'AZ',
        'BA',
        'BL',
        'BO',
        'BP',
        'BR',
        'BU',
        'CA',
        'CB',
        'CC',
        'CD',
        'CE',
        'CF',
        'CG',
        'CH',
        'CI',
        'CJ',
        'CK',
        'CL',
        'CM',
        'CN',
        'CO',
        'CP',
        'CQ',
        'CR',
        'CS',
        'CT',
        'DA',
        'E1',
        'E2',
        'E3',
        'E4',
        'EA',
        'EB',
        'EC',
        'ED',
        'EE',
        'EJ',
        'EM',
        'EP',
        'ER',
        'ET',
        'EX',
        'EY',
        'F1',
        'F2',
        'F3',
        'F4',
        'F5',
        'F6',
        'F7',
        'F8',
        'F9',
        'FA',
        'FB',
        'FC',
        'FP',
        'FX',
        'FY',
        'G0',
        'G1',
        'G2',
        'G3',
        'G4',
        'G5',
        'G6',
        'G7',
        'G8',
        'G9',
        'GA',
        'GB',
        'GC',
        'GD',
        'GE',
        'GF',
        'GG',
        'GH',
        'GJ',
        'GK',
        'GL',
        'GM',
        'GN',
        'GO',
        'GP',
        'GQ',
        'GR',
        'GS',
        'GT',
        'GU',
        'GV',
        'GW',
        'GX',
        'GY',
        'GZ',
        'H9',
        'HA',
        'HB',
        'HC',
        'HD',
        'HE',
        'HF',
        'HG',
        'HH',
        'HI',
        'HJ',
        'HK',
        'HL',
        'HM',
        'HN',
        'HO',
        'HP',
        'HQ',
        'HR',
        'HS',
        'HT',
        'HU',
        'HV',
        'HW',
        'HX',
        'HY',
        'HZ',
        'J1',
        'J2',
        'J3',
        'J4',
        'JA',
        'JB',
        'JC',
        'JD',
        'JE',
        'JF',
        'JG',
        'JW',
        'K0',
        'K1',
        'K2',
        'K3',
        'K4',
        'KA',
        'KB',
        'KC',
        'KD',
        'KE',
        'KF',
        'KG',
        'KH',
        'KI',
        'KJ',
        'KK',
        'KL',
        'KM',
        'KN',
        'KO',
        'KP',
        'KQ',
        'KR',
        'KS',
        'KT',
        'KU',
        'KV',
        'KW',
        'KX',
        'KY',
        'KZ',
        'L1',
        'LC',
        'LD',
        'LL',
        'LM',
        'LR',
        'LS',
        'LT',
        'M2',
        'ME',
        'MI',
        'MR',
        'MS',
        'NB',
        'NH',
        'NM',
        'NR',
        'NU',
        'P1',
        'P2',
        'P3',
        'P4',
        'P5',
        'P6',
        'PA',
        'PB',
        'PC',
        'PD',
        'PE',
        'PI',
        'PL',
        'PM',
        'PN',
        'PO',
        'PS',
        'PT',
        'Q0',
        'Q1',
        'Q2',
        'Q3',
        'Q4',
        'Q5',
        'Q6',
        'Q7',
        'Q8',
        'Q9',
        'QA',
        'QB',
        'QC',
        'QD',
        'QE',
        'QF',
        'QG',
        'QH',
        'QJ',
        'QK',
        'QL',
        'QM',
        'QN',
        'QP',
        'QQ',
        'QR',
        'QS',
        'QT',
        'QU',
        'QV',
        'QW',
        'QX',
        'QY',
        'QZ',
        'RA',
        'RB',
        'RC',
        'RD',
        'RE',
        'RI',
        'RP',
        'RR',
        'RT',
        'SA',
        'SB',
        'SC',
        'SD',
        'SE',
        'SF',
        'SG',
        'SH',
        'SJ',
        'SK',
        'SL',
        'SM',
        'SN',
        'SP',
        'SQ',
        'SS',
        'ST',
        'SU',
        'SV',
        'SW',
        'SY',
        'SZ',
        'T1',
        'T2',
        'T3',
        'T4',
        'T5',
        'T6',
        'T7',
        'T8',
        'T9',
        'TA',
        'TB',
        'TC',
        'TD',
        'TE',
        'TF',
        'TG',
        'TH',
        'TJ',
        'TK',
        'TL',
        'TM',
        'TN',
        'TP',
        'TQ',
        'TR',
        'TS',
        'TT',
        'TU',
        'TV',
        'TW',
        'TX',
        'U1',
        'U2',
        'U3',
        'U4',
        'U5',
        'U6',
        'U7',
        'U8',
        'U9',
        'UA',
        'UB',
        'UC',
        'UD',
        'UE',
        'UF',
        'UG',
        'UH',
        'UJ',
        'UK',
        'UN',
        'UP',
        'UQ',
        'UR',
        'US',
        'V1',
        'V2',
        'V3',
        'V4',
        'V5',
        'V6',
        'V7',
        'V8',
        'V9',
        'VP',
        'VR',
        'W1',
        'W5',
        'W6',
        'W7',
        'W8',
        'W9',
        'WC',
        'WH',
        'WP',
        'X1',
        'X2',
        'X3',
        'X4',
        'X5',
        'XE',
        'XP',
        'XS',
        'XU',
        'VM',
        'ZA',
        'ZB',
        'ZL',
        'ZS',
        '1P',
        '2P',
        '3P',
        '8P',
      ]),
      v.description(''),
    ),
    cpt_hcpcs_modifier4: v.pipe(
      v.picklist([
        '',
        '17',
        '1D',
        '22',
        '23',
        '24',
        '25',
        '26',
        '29',
        '32',
        '33',
        '47',
        '50',
        '51',
        '52',
        '53',
        '54',
        '55',
        '56',
        '57',
        '58',
        '59',
        '62',
        '63',
        '66',
        '73',
        '74',
        '76',
        '77',
        '78',
        '79',
        '80',
        '81',
        '82',
        '83',
        '90',
        '91',
        '92',
        '93',
        '95',
        '96',
        '97',
        '99',
        'A1',
        'A2',
        'A3',
        'A4',
        'A5',
        'A6',
        'A7',
        'A8',
        'A9',
        'AA',
        'AD',
        'AE',
        'AF',
        'AG',
        'AH',
        'AI',
        'AJ',
        'AK',
        'AM',
        'AO',
        'AP',
        'AQ',
        'AR',
        'AS',
        'AT',
        'AU',
        'AV',
        'AW',
        'AX',
        'AY',
        'AZ',
        'BA',
        'BL',
        'BO',
        'BP',
        'BR',
        'BU',
        'CA',
        'CB',
        'CC',
        'CD',
        'CE',
        'CF',
        'CG',
        'CH',
        'CI',
        'CJ',
        'CK',
        'CL',
        'CM',
        'CN',
        'CO',
        'CP',
        'CQ',
        'CR',
        'CS',
        'CT',
        'DA',
        'E1',
        'E2',
        'E3',
        'E4',
        'EA',
        'EB',
        'EC',
        'ED',
        'EE',
        'EJ',
        'EM',
        'EP',
        'ER',
        'ET',
        'EX',
        'EY',
        'F1',
        'F2',
        'F3',
        'F4',
        'F5',
        'F6',
        'F7',
        'F8',
        'F9',
        'FA',
        'FB',
        'FC',
        'FP',
        'FX',
        'FY',
        'G0',
        'G1',
        'G2',
        'G3',
        'G4',
        'G5',
        'G6',
        'G7',
        'G8',
        'G9',
        'GA',
        'GB',
        'GC',
        'GD',
        'GE',
        'GF',
        'GG',
        'GH',
        'GJ',
        'GK',
        'GL',
        'GM',
        'GN',
        'GO',
        'GP',
        'GQ',
        'GR',
        'GS',
        'GT',
        'GU',
        'GV',
        'GW',
        'GX',
        'GY',
        'GZ',
        'H9',
        'HA',
        'HB',
        'HC',
        'HD',
        'HE',
        'HF',
        'HG',
        'HH',
        'HI',
        'HJ',
        'HK',
        'HL',
        'HM',
        'HN',
        'HO',
        'HP',
        'HQ',
        'HR',
        'HS',
        'HT',
        'HU',
        'HV',
        'HW',
        'HX',
        'HY',
        'HZ',
        'J1',
        'J2',
        'J3',
        'J4',
        'JA',
        'JB',
        'JC',
        'JD',
        'JE',
        'JF',
        'JG',
        'JW',
        'K0',
        'K1',
        'K2',
        'K3',
        'K4',
        'KA',
        'KB',
        'KC',
        'KD',
        'KE',
        'KF',
        'KG',
        'KH',
        'KI',
        'KJ',
        'KK',
        'KL',
        'KM',
        'KN',
        'KO',
        'KP',
        'KQ',
        'KR',
        'KS',
        'KT',
        'KU',
        'KV',
        'KW',
        'KX',
        'KY',
        'KZ',
        'L1',
        'LC',
        'LD',
        'LL',
        'LM',
        'LR',
        'LS',
        'LT',
        'M2',
        'ME',
        'MI',
        'MR',
        'MS',
        'NB',
        'NH',
        'NM',
        'NR',
        'NU',
        'P1',
        'P2',
        'P3',
        'P4',
        'P5',
        'P6',
        'PA',
        'PB',
        'PC',
        'PD',
        'PE',
        'PI',
        'PL',
        'PM',
        'PN',
        'PO',
        'PS',
        'PT',
        'Q0',
        'Q1',
        'Q2',
        'Q3',
        'Q4',
        'Q5',
        'Q6',
        'Q7',
        'Q8',
        'Q9',
        'QA',
        'QB',
        'QC',
        'QD',
        'QE',
        'QF',
        'QG',
        'QH',
        'QJ',
        'QK',
        'QL',
        'QM',
        'QN',
        'QP',
        'QQ',
        'QR',
        'QS',
        'QT',
        'QU',
        'QV',
        'QW',
        'QX',
        'QY',
        'QZ',
        'RA',
        'RB',
        'RC',
        'RD',
        'RE',
        'RI',
        'RP',
        'RR',
        'RT',
        'SA',
        'SB',
        'SC',
        'SD',
        'SE',
        'SF',
        'SG',
        'SH',
        'SJ',
        'SK',
        'SL',
        'SM',
        'SN',
        'SP',
        'SQ',
        'SS',
        'ST',
        'SU',
        'SV',
        'SW',
        'SY',
        'SZ',
        'T1',
        'T2',
        'T3',
        'T4',
        'T5',
        'T6',
        'T7',
        'T8',
        'T9',
        'TA',
        'TB',
        'TC',
        'TD',
        'TE',
        'TF',
        'TG',
        'TH',
        'TJ',
        'TK',
        'TL',
        'TM',
        'TN',
        'TP',
        'TQ',
        'TR',
        'TS',
        'TT',
        'TU',
        'TV',
        'TW',
        'TX',
        'U1',
        'U2',
        'U3',
        'U4',
        'U5',
        'U6',
        'U7',
        'U8',
        'U9',
        'UA',
        'UB',
        'UC',
        'UD',
        'UE',
        'UF',
        'UG',
        'UH',
        'UJ',
        'UK',
        'UN',
        'UP',
        'UQ',
        'UR',
        'US',
        'V1',
        'V2',
        'V3',
        'V4',
        'V5',
        'V6',
        'V7',
        'V8',
        'V9',
        'VP',
        'VR',
        'W1',
        'W5',
        'W6',
        'W7',
        'W8',
        'W9',
        'WC',
        'WH',
        'WP',
        'X1',
        'X2',
        'X3',
        'X4',
        'X5',
        'XE',
        'XP',
        'XS',
        'XU',
        'VM',
        'ZA',
        'ZB',
        'ZL',
        'ZS',
        '1P',
        '2P',
        '3P',
        '8P',
      ]),
      v.description(''),
    ),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    description: v.pipe(v.string(), v.description('')),
    doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    insured_out_of_network_price: v.pipe(v.number(), v.description('')),
    insured_price: v.pipe(v.number(), v.description('')),
    ndc_code: v.pipe(v.string(), v.description('')),
    ndc_quantity: v.pipe(v.number(), v.description('')),
    ndc_units: v.pipe(v.picklist(['F2', 'GR', 'ME', 'ML', 'UN']), v.description('')),
    office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
    payer_id: v.pipe(
      v.string(),
      v.description(
        'Fee Schedule pricing specific to this payer, if null, then applies as default to all payers without a more specific fee schedule.',
      ),
    ),
    picklist_category: v.pipe(
      v.string(),
      v.description('Optional: Category to organize the code into.'),
    ),
    plan_name: v.pipe(v.string(), v.description('Name of insurance plan.')),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type DoctorFeeSchedule = v.InferOutput<typeof DoctorFeeScheduleSchema>

export const DoctorMessageSchema = v.object({
  archived: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, indicates that the message has been soft-deleted'),
      v.metadata({ readOnly: true }),
    ),
  ),
  attachment: v.optional(
    v.pipe(
      v.string(),
      v.description('Files are passed using `multipart/form-data` encoding, but returned as URLs.'),
    ),
  ),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  message_notes: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              created_by: v.pipe(
                v.string(),
                v.description('ID of `/api/users` who created the note'),
                v.metadata({ readOnly: true }),
              ),
              text: v.pipe(v.string(), v.description('Content of the note')),
            }),
          ),
          v.description('Additional note'),
        ),
      ),
      v.description('Array of notes attached to the message'),
    ),
  ),
  owner: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ID of `/api/users` who owns the message, who may be the doctor themselves or one of their staff members',
      ),
    ),
  ),
  patient: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of patient that the message concerns, if applicable'),
    ),
  ),
  read: v.optional(v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true }))),
  received_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  responsible_user: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ID of `/api/users` who has been assigned to process the message, who may be the doctor themselves or one of their staff members',
      ),
    ),
  ),
  starred: v.optional(v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true }))),
  title: v.pipe(v.string(), v.description('')),
  type: v.optional(
    v.pipe(
      v.picklist([
        'GP',
        'GC',
        'GT',
        'GZ',
        'IF',
        'OF',
        'IL',
        'IR',
        'OR',
        'IE',
        'OA',
        'PO',
        'PI',
        'PM',
        'OO',
        'OD',
        'ID',
        'DL',
        'CN',
      ]),
      v.description(
        '\nValue | Description\n----- | -----------\n`"GP"` | Generated PDF\n`"GC"` | Generated CSV\n`"GZ"` | Generated ZIP\n`"IF"` | Incoming Fax\n`"OF"` | Outgoing Fax\n`"IL"` | Incoming Labs\n`"IR"` | Inbound Referrals\n`"OR"` | Outbound Referrals\n`"IE"` | Incoming eRx\n`"OA"` | Online Appointments\n`"PO"` | Patient Onboarding\n`"PI"` | Patient Incoming Message\n`"PM"` | Patient Outgoing Message\n`"OO"` | Demo Meeting Message\n`"OD"` | Outbound Direct Message\n`"ID"` | Inbound Direct Message\n',
      ),
    ),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  workflow_step: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used by doctors and their staff to keep track of what step of processing the message is in',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type DoctorMessage = v.InferOutput<typeof DoctorMessageSchema>

export const EOBObjectSchema = v.object({
  check_date: v.optional(
    v.pipe(
      v.string(),
      v.description('Date of check. If missing, default to the date when the request is made'),
    ),
  ),
  deposit_date: v.optional(v.pipe(v.string(), v.description('Date when EOB gets deposited.'))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  insurance_payer_id: v.pipe(v.string(), v.description('')),
  insurance_payer_name: v.pipe(v.string(), v.description('')),
  insurance_payer_trace_number: v.pipe(v.string(), v.description('')),
  payment_method: v.optional(
    v.pipe(
      v.picklist(['', 'ACH', 'BOPCCP', 'BOPCTX', 'CHK', 'FWT', 'VPAY', 'NON']),
      v.description(
        '`""` - Unknown, `"ACH"` - Automated Clearing House (ACH), `"BOPCCP"` - Cash Concentration/Disbursement plus Addenda (CCD+) (ACH), `"BOPCTX"` - Corporate Trade Exchange (CTX) (ACH), `"CHK"` - Check, `"FWT"` - Federal Reserve Funds/Wire Transfer - Nonrepetitive, `"VPAY"` - vPayment, `"NON"` - Non-Payment Data',
      ),
    ),
  ),
  posted_date: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  scanned_eob: v.optional(v.pipe(v.string(), v.description(''))),
  total_paid: v.optional(
    v.pipe(v.number(), v.description('Total amount paid. If missing, default to 0.00')),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type EOBObject = v.InferOutput<typeof EOBObjectSchema>

export const ImplantableDeviceSchema = v.partial(
  v.object({
    archived: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true })),
    brand_name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    company_name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    expiration_date: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    gmdn_pt_name: v.pipe(
      v.string(),
      v.description(
        '"GMDN PT Name" or "SNOMED CT Description" mapped to the attribute in  the "GMDN PT Name"',
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    manufacturing_date: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    patient: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    procedure: v.pipe(
      v.string(),
      v.description('ID of `/api/procedures` object'),
      v.metadata({ readOnly: true }),
    ),
    serial_number: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description("One of `'active'` or `'inactive'`"),
      v.metadata({ readOnly: true }),
    ),
    udi: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    version_or_model: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type ImplantableDevice = v.InferOutput<typeof ImplantableDeviceSchema>

export const InsuranceSchema = v.partial(
  v.object({
    payer_id: v.pipe(v.string(), v.description('')),
    payer_name: v.pipe(v.string(), v.description('')),
    state: v.pipe(v.string(), v.description('')),
  }),
)

export type Insurance = v.InferOutput<typeof InsuranceSchema>

export const InventoryCategorySchema = v.partial(
  v.object({
    archived: v.pipe(v.boolean(), v.description('If the category is archived or not')),
    category_type: v.pipe(
      v.picklist(['vaccine', 'product', 'service']),
      v.description('Can be one of `"vaccine"`, `"product"` or `"service"`'),
    ),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    doctor: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.description('Name of the inventory category')),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type InventoryCategory = v.InferOutput<typeof InventoryCategorySchema>

export const InventoryVaccineSchema = v.object({
  category: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of `/api/inventory_categories`')),
  ),
  cost: v.optional(v.pipe(v.number(), v.description('Base cost for consumables.'))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  current_quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This field can onlyu be changed by creating new patient vaccine record. Current quantity of an inventory vaccine is calculated by subtract number of records pointing to this inventory from the original quantity value.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  cvx_code: v.optional(v.pipe(v.string(), v.description(''))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  expiry: v.optional(v.pipe(v.string(), v.description('When will the vaccine expire'))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  lot_number: v.optional(v.pipe(v.string(), v.description(''))),
  manufacturer: v.optional(v.pipe(v.string(), v.description(''))),
  manufacturer_code: v.pipe(v.string(), v.description('')),
  name: v.pipe(v.string(), v.description('')),
  note: v.optional(v.pipe(v.string(), v.description(''))),
  original_quantity: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Default to zero')),
  ),
  price: v.optional(v.pipe(v.number(), v.description(''))),
  price_with_tax: v.optional(v.pipe(v.number(), v.description(''))),
  sales_tax_applicable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Is sales tax applicable to this service/product? Default to false'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive', 'archived', 'voided']),
      v.description(
        'Status of vaccine, could be one of `active`, `inactive`, `archived`, `voided`, default to `active`',
      ),
    ),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  vaccination_type: v.optional(
    v.pipe(v.string(), v.description('Default to `"standard vaccine"`')),
  ),
})

export type InventoryVaccine = v.InferOutput<typeof InventoryVaccineSchema>

export const LabOrderSchema = v.object({
  accession_number: v.optional(v.pipe(v.string(), v.description('For external use only'))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  documents: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('ID of an associated lab document'))),
      v.description('Associated `/lab_documents` objects'),
      v.metadata({ readOnly: true }),
    ),
  ),
  icd10_codes: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('The numeric ICD-10 code')),
              description: v.pipe(
                v.string(),
                v.description('Short description  of the ICD-10 code'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description('ICD-10 codes of the conditions which the tests concerns.'),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  notes: v.optional(v.pipe(v.string(), v.description(''))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  priority: v.optional(
    v.pipe(v.picklist(['N', 'S']), v.description('`"Normal"` or `"STAT"`. Default `"Normal"`')),
  ),
  requisition_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID printed on the requisition PDF. Generally the same as id.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Equivalent to HL7\'s ORC.5. Defaults to `"N"`.\nValue | Notes\n----- | -----\n`"N"` | not sent                                          |\n`"Q"` | queued for processing                             |\n`"A"` | `ABN (Advance Beneficiary Notice)` required       |\n`"S"` | send                                              |\n`"R"` | results received                                  |\n`"E"` | error                                             |\n',
      ),
    ),
  ),
  sublab: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.description('Time at which the order was submitted. Defaults to now'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type LabOrder = v.InferOutput<typeof LabOrderSchema>

export const LabOrderDocumentSchema = v.object({
  document: v.pipe(v.string(), v.description('')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  lab_order: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the order this document is associated with'),
  ),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.description('Time at which the document was uploaded'),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.pipe(
    v.picklist(['REQ', 'ABN', 'R-A', 'RES']),
    v.description(
      '\nValue | Notes\n----- | -----\n`"REQ"` | requisition form                                              |\n`"ABN"` | `ABN (Advance Beneficiary Notice)`                            |\n`"R-A"` | requisition form and :abbr:`ABN (Advance Beneficiary Notice)` |\n`"RES"` | lab results                                                   |\n',
    ),
  ),
})

export type LabOrderDocument = v.InferOutput<typeof LabOrderDocumentSchema>

export const LabResultSchema = v.object({
  abnormal_status: v.optional(
    v.pipe(
      v.picklist(['L', 'LL', 'H', 'HH', '<', '>', 'A', 'AA', 'S', 'R', 'I', 'NEG', 'POS', 'N', '']),
      v.description(
        "\nValue | Notes\n----- | -----\n`'L'` | `'low'`\n`'LL'` | `'alert low'`\n`'H'` | `'high'`\n`'HH'` | `'alert high'`\n`'<'` | `'panic low'`\n`'>'` | `'panic high'`\n`'A'` | `'abnormal'`\n`'AA'` | `'very abnormal'`\n`'S'` | `'susceptible'`\n`'R'` | `'resistant'`\n`'I'` | `'intermediate'`\n`'NEG'` | `'negative'`\n`'POS'` | `'positive'`\n`'N'` | `'normal'`\n`''` | `'no comment'`\n",
      ),
    ),
  ),
  comments: v.optional(v.pipe(v.string(), v.description(''))),
  document: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of `/lab_documents` object for the result'),
  ),
  group_code: v.optional(
    v.pipe(v.string(), v.description('This is the code used for grouping result data.')),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  is_abnormal: v.optional(
    v.pipe(
      v.string(),
      v.description("If true, the result will be flagged for the doctor's attention"),
    ),
  ),
  lab_order: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of `/lab_orders` object the result belongs to'),
      v.metadata({ readOnly: true }),
    ),
  ),
  lab_test: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of `/lab_tests` object for the result'),
  ),
  normal_range: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When ``value_is_numeric`` is True, this parameter must be a string of the form ``"<lower> <upper>", where both lower and upper are numerical``',
      ),
    ),
  ),
  observation_code: v.optional(v.pipe(v.string(), v.description(''))),
  observation_description: v.optional(
    v.pipe(v.string(), v.description('For example, ``"Blood Urea Nitrogen (BUN)"``')),
  ),
  specimen_received: v.optional(v.pipe(v.string(), v.description(''))),
  status: v.pipe(
    v.picklist(['P', 'I', 'C', 'F', 'X']),
    v.description(
      "\nValue | Notes\n----- | -----\n`'P'` | `'preliminary'`\n`'I'` | `'pending'`\n`'C'` | `'correction'`\n`'F'` | `'final'`\n`'X'` | `'canceled'`\n",
    ),
  ),
  test_performed: v.pipe(v.string(), v.description('')),
  unit: v.optional(v.pipe(v.string(), v.description('Unit used for the value'))),
  value: v.pipe(v.string(), v.description('')),
  value_is_numeric: v.optional(v.pipe(v.boolean(), v.description('Default to `False`'))),
})

export type LabResult = v.InferOutput<typeof LabResultSchema>

export const LabTestSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.description(''))),
  collection_date: v.optional(
    v.pipe(v.string(), v.description('The date the specimen were collected')),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Short description of the ICD-10 code')),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  internal_notes: v.optional(
    v.pipe(v.string(), v.description('Notes which are meant for, and read by, the labs')),
  ),
  lab_order: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of associated lab order')),
  name: v.optional(v.pipe(v.string(), v.description('Name for the test'))),
  report_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Notes which are not meant for labs, but are copied on the results.'),
    ),
  ),
  specimen_condition: v.optional(v.pipe(v.string(), v.description(''))),
  specimen_source: v.optional(v.pipe(v.string(), v.description(''))),
  specimen_total_volume: v.optional(v.pipe(v.number(), v.description(''))),
  status: v.optional(
    v.pipe(
      v.picklist(['P', 'I', 'C', 'F', 'X']),
      v.description(
        'One of `"preliminary"`, `"pending"`, `"correction"`, `"final"` or `"canceled"`. Defaults to `"preliminary"`',
      ),
    ),
  ),
})

export type LabTest = v.InferOutput<typeof LabTestSchema>

export const LabVendorLocationSchema = v.object({
  facility_code: v.pipe(
    v.string(),
    v.description('Used for identifying the lab in orders and results'),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('')),
  vendor_name: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type LabVendorLocation = v.InferOutput<typeof LabVendorLocationSchema>

export const LineItemTransactionSchema = v.partial(
  v.object({
    adjustment: v.pipe(v.number(), v.description('Adjustment from total billed')),
    adjustment_group_code: v.pipe(
      v.picklist(['', 'CO', 'OA', 'PI', 'PR']),
      v.description('Group code for adjustment'),
      v.metadata({ readOnly: true }),
    ),
    adjustment_reason: v.pipe(
      v.picklist([
        '-3',
        '-2',
        '-4',
        '-1',
        '0',
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        '11',
        '12',
        '13',
        '14',
        '15',
        '16',
        '18',
        '19',
        '20',
        '21',
        '22',
        '23',
        '24',
        '26',
        '27',
        '29',
        '31',
        '32',
        '33',
        '34',
        '35',
        '39',
        '40',
        '44',
        '45',
        '49',
        '50',
        '51',
        '53',
        '54',
        '55',
        '56',
        '58',
        '59',
        '60',
        '61',
        '66',
        '69',
        '70',
        '74',
        '75',
        '76',
        '78',
        '85',
        '87',
        '89',
        '90',
        '91',
        '94',
        '95',
        '96',
        '97',
        '100',
        '101',
        '102',
        '103',
        '104',
        '105',
        '106',
        '107',
        '108',
        '109',
        '110',
        '111',
        '112',
        '114',
        '115',
        '116',
        '117',
        '118',
        '119',
        '121',
        '122',
        '125',
        '128',
        '129',
        '130',
        '131',
        '132',
        '133',
        '134',
        '135',
        '136',
        '137',
        '138',
        '139',
        '140',
        '142',
        '143',
        '144',
        '146',
        '147',
        '148',
        '149',
        '150',
        '151',
        '152',
        '153',
        '154',
        '155',
        '157',
        '158',
        '159',
        '160',
        '161',
        '162',
        '163',
        '164',
        '165',
        '166',
        '167',
        '168',
        '169',
        '170',
        '171',
        '172',
        '173',
        '174',
        '175',
        '176',
        '177',
        '178',
        '179',
        '180',
        '181',
        '182',
        '183',
        '184',
        '185',
        '186',
        '187',
        '188',
        '189',
        '190',
        '191',
        '192',
        '193',
        '194',
        '195',
        '197',
        '198',
        '199',
        '200',
        '201',
        '202',
        '203',
        '204',
        '205',
        '206',
        '207',
        '208',
        '209',
        '210',
        '211',
        '212',
        '213',
        '214',
        '215',
        '216',
        '217',
        '218',
        '219',
        '220',
        '221',
        '222',
        '223',
        '224',
        '225',
        '226',
        '227',
        '228',
        '229',
        '230',
        '231',
        '232',
        '233',
        '234',
        '235',
        '236',
        '237',
        '238',
        '239',
        '240',
        '241',
        '242',
        '243',
        '244',
        '245',
        '246',
        '247',
        '248',
        '249',
        '250',
        '251',
        '252',
        '253',
        '254',
        '256',
        '257',
        '258',
        '259',
        '260',
        '261',
        '262',
        '263',
        '264',
        '265',
        '266',
        '267',
        '268',
        '269',
        '270',
        '271',
        '272',
        '273',
        '274',
        '275',
        '276',
        '277',
        '287',
        '288',
        'A0',
        'A1',
        'A5',
        'A6',
        'A7',
        'A8',
        'B1',
        'B4',
        'B5',
        'B7',
        'B8',
        'B9',
        'B10',
        'B11',
        'B12',
        'B13',
        'B14',
        'B15',
        'B16',
        'B20',
        'B22',
        'B23',
        'P1',
        'P2',
        'P3',
        'P4',
        'P5',
        'P6',
        'P7',
        'P8',
        'P9',
        'P10',
        'P11',
        'P12',
        'P13',
        'P14',
        'P15',
        'P16',
        'P17',
        'P18',
        'P19',
        'P20',
        'P21',
        'P22',
        'P23',
        'W1',
        'W2',
        'W3',
        'W4',
        'Y1',
        'Y2',
        'Y3',
      ]),
      v.description('Reason for adjustment'),
    ),
    appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('Appointment ID')),
    check_date: v.pipe(v.string(), v.description('Date of check'), v.metadata({ readOnly: true })),
    claim_status: v.pipe(
      v.picklist([
        '',
        '0',
        '1',
        '2',
        '3',
        '4',
        '5',
        '10',
        '13',
        '15',
        '16',
        '17',
        '19',
        '20',
        '21',
        '22',
        '23',
        '25',
        '27',
      ]),
      v.description('Status of claim'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('Doctor ID')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    ins_name: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Can be one of the following, `1`(Primary Insurance), `2`(Secondary Insurance)',
      ),
    ),
    ins_paid: v.pipe(v.number(), v.description('')),
    line_item: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of `/api/line_item` object'),
    ),
    patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
    posted_date: v.pipe(
      v.string(),
      v.description('Date when transaction is created'),
      v.metadata({ readOnly: true }),
    ),
    trace_number: v.pipe(v.string(), v.description('Check number')),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type LineItemTransaction = v.InferOutput<typeof LineItemTransactionSchema>

export const OfficeSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    archived: v.pipe(
      v.boolean(),
      v.description('Indicates that the object has been soft-deleted and should not be used'),
    ),
    city: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    country: v.pipe(
      v.picklist([
        '',
        'AF',
        'AX',
        'AL',
        'DZ',
        'AS',
        'AD',
        'AO',
        'AI',
        'AQ',
        'AG',
        'AR',
        'AM',
        'AW',
        'AU',
        'AT',
        'AZ',
        'BS',
        'BH',
        'BD',
        'BB',
        'BY',
        'BE',
        'BZ',
        'BJ',
        'BM',
        'BT',
        'BO',
        'BQ',
        'BA',
        'BW',
        'BV',
        'BR',
        'IO',
        'BN',
        'BG',
        'BF',
        'BI',
        'KH',
        'CM',
        'CA',
        'CV',
        'KY',
        'CF',
        'TD',
        'CL',
        'CN',
        'CX',
        'CC',
        'CO',
        'KM',
        'CG',
        'CD',
        'CK',
        'CR',
        'CI',
        'HR',
        'CU',
        'CW',
        'CY',
        'CZ',
        'CYM',
        'DK',
        'DJ',
        'DM',
        'DO',
        'EC',
        'EG',
        'SV',
        'GQ',
        'ER',
        'EE',
        'ET',
        'FK',
        'FO',
        'FJ',
        'FI',
        'FR',
        'GF',
        'PF',
        'TF',
        'GA',
        'GM',
        'GE',
        'DE',
        'GH',
        'GI',
        'GR',
        'GL',
        'GD',
        'GP',
        'GU',
        'GT',
        'GG',
        'GN',
        'GW',
        'GY',
        'HT',
        'HM',
        'VA',
        'HN',
        'HK',
        'HU',
        'IS',
        'IN',
        'ID',
        'IR',
        'IQ',
        'IE',
        'IM',
        'IL',
        'IT',
        'JM',
        'JP',
        'JE',
        'JO',
        'KZ',
        'KE',
        'KI',
        'KP',
        'KR',
        'XK',
        'KW',
        'KG',
        'LA',
        'LV',
        'LB',
        'LS',
        'LR',
        'LY',
        'LI',
        'LT',
        'LU',
        'MO',
        'MK',
        'MG',
        'MW',
        'MY',
        'MV',
        'ML',
        'MT',
        'MH',
        'MQ',
        'MR',
        'MU',
        'YT',
        'MX',
        'FM',
        'MD',
        'MC',
        'MN',
        'ME',
        'MS',
        'MA',
        'MZ',
        'MM',
        'NA',
        'NR',
        'NP',
        'NL',
        'NC',
        'NZ',
        'NI',
        'NE',
        'NG',
        'NU',
        'NF',
        'MP',
        'NO',
        'OM',
        'PK',
        'PW',
        'PS',
        'PA',
        'PG',
        'PY',
        'PE',
        'PH',
        'PN',
        'PL',
        'PT',
        'PR',
        'QA',
        'RE',
        'RO',
        'RU',
        'RW',
        'BL',
        'SH',
        'KN',
        'LC',
        'MF',
        'PM',
        'VC',
        'WS',
        'SM',
        'ST',
        'SA',
        'SN',
        'RS',
        'SC',
        'SL',
        'SG',
        'SX',
        'SK',
        'SI',
        'SB',
        'SO',
        'ZA',
        'GS',
        'SS',
        'ES',
        'LK',
        'SD',
        'SR',
        'SJ',
        'SZ',
        'SE',
        'CH',
        'SY',
        'TW',
        'TJ',
        'TZ',
        'TH',
        'TL',
        'TG',
        'TK',
        'TO',
        'TT',
        'TN',
        'TR',
        'TM',
        'TC',
        'TV',
        'UG',
        'UA',
        'AE',
        'GB',
        'US',
        'UM',
        'UY',
        'UZ',
        'VU',
        'VE',
        'VN',
        'VG',
        'VI',
        'WF',
        'EH',
        'YE',
        'ZM',
        'ZW',
      ]),
      v.description('Two-letter country code'),
      v.metadata({ readOnly: true }),
    ),
    doctor: v.pipe(
      v.string(),
      v.description('ID of the doctor who owns the office'),
      v.metadata({ readOnly: true }),
    ),
    end_time: v.pipe(v.string(), v.description('Truncated to the hour. Default is `24:00`')),
    exam_rooms: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    fax_number: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    online_scheduling: v.pipe(v.boolean(), v.description('Default is `false`')),
    online_timeslots: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              day: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('`0`(Monday), ..., `6`(Sunday)'),
              ),
              hour: v.pipe(v.pipe(v.number(), v.integer()), v.description('From `0` to `23`')),
              minute: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('One of `0`, `15`, `30` or `45`'),
              ),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description('Array of timslots'),
    ),
    phone_number: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    start_time: v.pipe(v.string(), v.description('Truncated to the hour. Default is `00:00:00`')),
    state: v.pipe(
      v.picklist([
        'AL',
        'AK',
        'AS',
        'AZ',
        'AR',
        'AA',
        'AE',
        'AP',
        'CA',
        'CO',
        'CT',
        'DE',
        'DC',
        'FL',
        'GA',
        'GU',
        'HI',
        'ID',
        'IL',
        'IN',
        'IA',
        'KS',
        'KY',
        'LA',
        'ME',
        'MD',
        'MA',
        'MI',
        'MN',
        'MS',
        'MO',
        'MT',
        'NE',
        'NV',
        'NH',
        'NJ',
        'NM',
        'NY',
        'NC',
        'ND',
        'MP',
        'OH',
        'OK',
        'OR',
        'PA',
        'PR',
        'RI',
        'SC',
        'SD',
        'TN',
        'TX',
        'UT',
        'VT',
        'VI',
        'VA',
        'WA',
        'WV',
        'WI',
        'WY',
      ]),
      v.description('Two-letter abbreviation'),
      v.metadata({ readOnly: true }),
    ),
    tax_id_number_professional: v.pipe(
      v.string(),
      v.description('Billing Tax ID #'),
      v.metadata({ readOnly: true }),
    ),
    zip_code: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type Office = v.InferOutput<typeof OfficeSchema>

export const PatientSchema = v.object({
  address: v.optional(v.pipe(v.string(), v.description(''))),
  auto_accident_insurance: v.optional(
    v.pipe(
      v.partial(
        v.object({
          auto_accident_case_number: v.pipe(v.string(), v.description('')),
          auto_accident_claim_rep_address: v.pipe(v.string(), v.description('')),
          auto_accident_claim_rep_city: v.pipe(v.string(), v.description('')),
          auto_accident_claim_rep_is_insurer: v.pipe(
            v.boolean(),
            v.description("Is the insurer's claim representative the insurer?"),
          ),
          auto_accident_claim_rep_name: v.pipe(v.string(), v.description('')),
          auto_accident_claim_rep_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description(''),
          ),
          auto_accident_claim_rep_zip: v.pipe(v.string(), v.description('')),
          auto_accident_company: v.pipe(v.string(), v.description('')),
          auto_accident_date_of_accident: v.pipe(v.string(), v.description('')),
          auto_accident_disabled_from_date: v.pipe(
            v.string(),
            v.description('Patient was disabled (unable to work) from'),
          ),
          auto_accident_disabled_to_date: v.pipe(
            v.string(),
            v.description('Patient was disabled (unable to work) to'),
          ),
          auto_accident_had_similar_condition: v.pipe(
            v.boolean(),
            v.description('Has the patient had same or similar condition?'),
          ),
          auto_accident_is_subscriber_the_patient: v.pipe(
            v.boolean(),
            v.description("True if the insurance policy is under patient's own name."),
          ),
          auto_accident_notes: v.pipe(v.string(), v.description('')),
          auto_accident_patient_relationship_to_subscriber: v.pipe(
            v.picklist([
              '',
              '01',
              '04',
              '05',
              '07',
              '10',
              '15',
              '17',
              '19',
              '20',
              '21',
              '22',
              '23',
              '24',
              '29',
              '32',
              '33',
              '36',
              '39',
              '40',
              '41',
              '43',
              '53',
              '76',
              'G8',
            ]),
            v.description(''),
          ),
          auto_accident_payer_address: v.pipe(v.string(), v.description('')),
          auto_accident_payer_city: v.pipe(v.string(), v.description('')),
          auto_accident_payer_id: v.pipe(v.string(), v.description('Auto Accident Payer ID')),
          auto_accident_payer_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description(''),
          ),
          auto_accident_payer_zip: v.pipe(v.string(), v.description('')),
          auto_accident_policy_number: v.pipe(v.string(), v.description('')),
          auto_accident_return_to_work_date: v.pipe(
            v.string(),
            v.description('If still disabled, patient should be able to return to work on'),
          ),
          auto_accident_significant_injury: v.pipe(
            v.picklist(['YES', 'NO', 'N\\A']),
            v.description(''),
          ),
          auto_accident_significant_injury_notes: v.pipe(v.string(), v.description('')),
          auto_accident_similar_condition_date: v.pipe(
            v.string(),
            v.description('Date of same or similar condition'),
          ),
          auto_accident_similar_condition_notes: v.pipe(v.string(), v.description('')),
          auto_accident_state_of_occurrence: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description(''),
          ),
          auto_accident_still_under_care: v.pipe(
            v.boolean(),
            v.description('Is patient still under your care for this condition?'),
          ),
          auto_accident_subscriber_address: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_city: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_date_of_birth: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_first_name: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_last_name: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_middle_name: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_phone_number: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_social_security: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description(''),
          ),
          auto_accident_subscriber_suffix: v.pipe(v.string(), v.description('')),
          auto_accident_subscriber_zip_code: v.pipe(v.string(), v.description('')),
          auto_accident_treatment_duration: v.pipe(v.string(), v.description('')),
          auto_accident_will_require_therapy: v.pipe(
            v.boolean(),
            v.description(
              'Will the patient require rehabilitation and/or occupational therapy as a result of the injuries sustained in this accident?',
            ),
          ),
          auto_accident_will_require_therapy_rec: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description(''),
    ),
  ),
  cell_phone: v.optional(v.pipe(v.string(), v.description(''))),
  chart_id: v.optional(
    v.pipe(v.string(), v.description('Automatically set using first & last name if absent')),
  ),
  city: v.optional(v.pipe(v.string(), v.description(''))),
  copay: v.optional(v.pipe(v.string(), v.description(''))),
  custom_demographics: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              field_type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of the `/api/custom_demographics` object'),
              ),
              updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              value: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description('Custom demographic values the patient has'),
        ),
      ),
      v.description(''),
    ),
  ),
  date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
  date_of_first_appointment: v.optional(
    v.pipe(v.string(), v.description('Date of first patient visit.')),
  ),
  date_of_last_appointment: v.optional(
    v.pipe(v.string(), v.description('Date of previous patient visit')),
  ),
  default_pharmacy: v.optional(
    v.pipe(v.string(), v.description("ncpdp id of patient's default pharmacy")),
  ),
  disable_sms_messages: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If True, suppress SMS/Txt messages to this patient even if we have a cell phone # for them.',
      ),
    ),
  ),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  email: v.optional(v.pipe(v.string(), v.description(''))),
  emergency_contact_name: v.optional(v.pipe(v.string(), v.description(''))),
  emergency_contact_phone: v.optional(v.pipe(v.string(), v.description(''))),
  emergency_contact_relation: v.optional(v.pipe(v.string(), v.description(''))),
  employer: v.optional(v.pipe(v.string(), v.description(''))),
  employer_address: v.optional(v.pipe(v.string(), v.description(''))),
  employer_city: v.optional(v.pipe(v.string(), v.description(''))),
  employer_state: v.optional(v.pipe(v.string(), v.description('Two-letter abbreviation'))),
  employer_zip_code: v.optional(v.pipe(v.string(), v.description(''))),
  ethnicity: v.optional(
    v.pipe(
      v.picklist(['blank', 'hispanic', 'not_hispanic', 'declined']),
      v.description('One of `"blank"`, `"hispanic"`, `"not_hispanic"` or `"declined"`'),
    ),
  ),
  first_name: v.optional(v.pipe(v.string(), v.description(''))),
  gender: v.pipe(
    v.picklist(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']),
    v.description('One of `"Male"`, `"Female"`, or `"Other"`'),
  ),
  home_phone: v.optional(v.pipe(v.string(), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  last_name: v.optional(v.pipe(v.string(), v.description(''))),
  middle_name: v.optional(v.pipe(v.string(), v.description(''))),
  nick_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Common name for patient, should be used instead of first name if supplied.'),
    ),
  ),
  office_phone: v.optional(v.pipe(v.string(), v.description(''))),
  offices: v.optional(
    v.pipe(
      v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      v.description('IDs of every office this patient has been to'),
    ),
  ),
  patient_flags: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              archived: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true })),
              color: v.pipe(v.string(), v.description('')),
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              doctor: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of doctor who owns the flag'),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(''),
                v.metadata({ readOnly: true }),
              ),
              name: v.pipe(v.string(), v.description('')),
              priority: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
            }),
          ),
          v.description('Array of patien flag type objects'),
        ),
      ),
      v.description('Possible patient flag type that can be attached to the patient'),
      v.metadata({ readOnly: true }),
    ),
  ),
  patient_flags_attached: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              archived: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: true })),
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              flag_text: v.pipe(v.string(), v.description('Description of the patient flag')),
              flag_type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of the associated `/api/patient_flag_types` object'),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(''),
                v.metadata({ readOnly: true }),
              ),
              updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
            }),
          ),
          v.description('Array of patient flag objects'),
        ),
      ),
      v.description('Patient flags attached to the patient'),
    ),
  ),
  patient_payment_profile: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Cash',
        'Insurance',
        'Insurance Out of Network',
        'Auto Accident',
        "Worker's Comp",
      ]),
      v.description(
        'One of `""`, `"Cash"`, `"Insurance"`, `"Insurance Out of Network"`, `"Auto Accident"` or `"Worker\'s Comp"`.<br>**Note:** Patient must already have either `primary_insurance` or `secondary_insurance` or new `primary_insurance` or `secondary_insurance` is passed in request if `Insurance`, `Auto Accident` or `Worker\'s Comp` payment profiles are chosen.',
      ),
    ),
  ),
  patient_photo: v.optional(v.pipe(v.string(), v.description(''))),
  patient_photo_date: v.optional(
    v.pipe(v.string(), v.description('Cannot be passed without `patient_photo`')),
  ),
  patient_status: v.optional(
    v.pipe(
      v.picklist(['A', 'I', 'D']),
      v.description('One of `"A"` (active), `"I"` (inactive), `"D"` (inactive-deceased)'),
    ),
  ),
  preferred_language: v.optional(
    v.pipe(
      v.picklist([
        'blank',
        'eng',
        'zho',
        'fra',
        'ita',
        'jpn',
        'por',
        'rus',
        'spa',
        'other',
        'unknown',
        'declined',
      ]),
      v.description('Use ISO 639 alpha-3 codes'),
    ),
  ),
  primary_care_physician: v.optional(
    v.pipe(v.string(), v.description('Referring doctor for this patient')),
  ),
  primary_insurance: v.optional(
    v.pipe(
      v.partial(
        v.object({
          insurance_claim_office_number: v.pipe(
            v.string(),
            v.description('Insurance office phone number'),
          ),
          insurance_company: v.pipe(v.string(), v.description('')),
          insurance_group_name: v.pipe(v.string(), v.description('')),
          insurance_group_number: v.pipe(v.string(), v.description('')),
          insurance_id_number: v.pipe(v.string(), v.description('')),
          insurance_payer_id: v.pipe(v.string(), v.description('')),
          insurance_plan_name: v.pipe(v.string(), v.description('Name of insurance plan.')),
          insurance_plan_type: v.pipe(
            v.picklist([
              '',
              'AM',
              'BL',
              'CH',
              'CI',
              '17',
              'DS',
              '14',
              'FI',
              'HM',
              '16',
              '15',
              'LM',
              'MC',
              'MA',
              'MB',
              'ZZ',
              'OF',
              '11',
              '13',
              '12',
              'TV',
              'VA',
              'WC',
            ]),
            v.description(''),
          ),
          is_subscriber_the_patient: v.pipe(
            v.boolean(),
            v.description(
              "True if the insurance policy is under patient's own name. Defaults to true",
            ),
          ),
          patient_relationship_to_subscriber: v.pipe(
            v.picklist([
              '',
              '01',
              '04',
              '05',
              '07',
              '10',
              '15',
              '17',
              '19',
              '20',
              '21',
              '22',
              '23',
              '24',
              '29',
              '32',
              '33',
              '36',
              '39',
              '40',
              '41',
              '43',
              '53',
              '76',
              'G8',
            ]),
            v.description('HCFA/1500 individual relationship code'),
          ),
          photo_back: v.pipe(v.string(), v.description('Photo of back of insurance card')),
          photo_front: v.pipe(v.string(), v.description('Photo of front of insurance card')),
          subscriber_address: v.pipe(v.string(), v.description('')),
          subscriber_city: v.pipe(v.string(), v.description('')),
          subscriber_country: v.pipe(
            v.picklist([
              '',
              'AF',
              'AX',
              'AL',
              'DZ',
              'AS',
              'AD',
              'AO',
              'AI',
              'AQ',
              'AG',
              'AR',
              'AM',
              'AW',
              'AU',
              'AT',
              'AZ',
              'BS',
              'BH',
              'BD',
              'BB',
              'BY',
              'BE',
              'BZ',
              'BJ',
              'BM',
              'BT',
              'BO',
              'BQ',
              'BA',
              'BW',
              'BV',
              'BR',
              'IO',
              'BN',
              'BG',
              'BF',
              'BI',
              'KH',
              'CM',
              'CA',
              'CV',
              'KY',
              'CF',
              'TD',
              'CL',
              'CN',
              'CX',
              'CC',
              'CO',
              'KM',
              'CG',
              'CD',
              'CK',
              'CR',
              'CI',
              'HR',
              'CU',
              'CW',
              'CY',
              'CZ',
              'CYM',
              'DK',
              'DJ',
              'DM',
              'DO',
              'EC',
              'EG',
              'SV',
              'GQ',
              'ER',
              'EE',
              'ET',
              'FK',
              'FO',
              'FJ',
              'FI',
              'FR',
              'GF',
              'PF',
              'TF',
              'GA',
              'GM',
              'GE',
              'DE',
              'GH',
              'GI',
              'GR',
              'GL',
              'GD',
              'GP',
              'GU',
              'GT',
              'GG',
              'GN',
              'GW',
              'GY',
              'HT',
              'HM',
              'VA',
              'HN',
              'HK',
              'HU',
              'IS',
              'IN',
              'ID',
              'IR',
              'IQ',
              'IE',
              'IM',
              'IL',
              'IT',
              'JM',
              'JP',
              'JE',
              'JO',
              'KZ',
              'KE',
              'KI',
              'KP',
              'KR',
              'XK',
              'KW',
              'KG',
              'LA',
              'LV',
              'LB',
              'LS',
              'LR',
              'LY',
              'LI',
              'LT',
              'LU',
              'MO',
              'MK',
              'MG',
              'MW',
              'MY',
              'MV',
              'ML',
              'MT',
              'MH',
              'MQ',
              'MR',
              'MU',
              'YT',
              'MX',
              'FM',
              'MD',
              'MC',
              'MN',
              'ME',
              'MS',
              'MA',
              'MZ',
              'MM',
              'NA',
              'NR',
              'NP',
              'NL',
              'NC',
              'NZ',
              'NI',
              'NE',
              'NG',
              'NU',
              'NF',
              'MP',
              'NO',
              'OM',
              'PK',
              'PW',
              'PS',
              'PA',
              'PG',
              'PY',
              'PE',
              'PH',
              'PN',
              'PL',
              'PT',
              'PR',
              'QA',
              'RE',
              'RO',
              'RU',
              'RW',
              'BL',
              'SH',
              'KN',
              'LC',
              'MF',
              'PM',
              'VC',
              'WS',
              'SM',
              'ST',
              'SA',
              'SN',
              'RS',
              'SC',
              'SL',
              'SG',
              'SX',
              'SK',
              'SI',
              'SB',
              'SO',
              'ZA',
              'GS',
              'SS',
              'ES',
              'LK',
              'SD',
              'SR',
              'SJ',
              'SZ',
              'SE',
              'CH',
              'SY',
              'TW',
              'TJ',
              'TZ',
              'TH',
              'TL',
              'TG',
              'TK',
              'TO',
              'TT',
              'TN',
              'TR',
              'TM',
              'TC',
              'TV',
              'UG',
              'UA',
              'AE',
              'GB',
              'US',
              'UM',
              'UY',
              'UZ',
              'VU',
              'VE',
              'VN',
              'VG',
              'VI',
              'WF',
              'EH',
              'YE',
              'ZM',
              'ZW',
            ]),
            v.description('Two-letter country code'),
          ),
          subscriber_date_of_birth: v.pipe(v.string(), v.description('')),
          subscriber_first_name: v.pipe(v.string(), v.description('')),
          subscriber_gender: v.pipe(
            v.picklist(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']),
            v.description('One of `"Male"` or `"Female"`'),
          ),
          subscriber_last_name: v.pipe(v.string(), v.description('')),
          subscriber_middle_name: v.pipe(v.string(), v.description('')),
          subscriber_social_security: v.pipe(v.string(), v.description('')),
          subscriber_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description('Two-letter state code'),
          ),
          subscriber_suffix: v.pipe(v.string(), v.description('E.g. `"II"` or `"III"`')),
          subscriber_zip_code: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description(
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
      ),
    ),
  ),
  race: v.optional(
    v.pipe(
      v.picklist(['blank', 'indian', 'asian', 'black', 'hawaiian', 'white', 'other', 'declined']),
      v.description(
        'One of `"blank"`, `"indian"`, `"asian"`, `"black"`, `"hawaiian"`, `"white"` or `"declined"`',
      ),
    ),
  ),
  referring_doctor: v.optional(
    v.pipe(
      v.partial(
        v.object({
          address: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          fax: v.pipe(v.string(), v.description('Should follow format "xxx-xx-xxxx"')),
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          middle_name: v.pipe(v.string(), v.description('')),
          npi: v.pipe(v.string(), v.description('')),
          phone: v.pipe(v.string(), v.description('Should follow format "xxx-xx-xxxx"')),
          provider_number: v.pipe(v.string(), v.description('')),
          provider_qualifier: v.pipe(
            v.picklist(['', '0B', '1G', 'G2']),
            v.description(
              "Can be one of following, `''`, `'0B'`(State License #), `'1G'`(Provider UPIN #), `'G2'`(Provider Commercial #)",
            ),
          ),
          specialty: v.pipe(
            v.picklist([
              '',
              'Acupuncture',
              'Advanced Practice Midwife',
              'Aesthetic Medicine',
              'Aesthetician',
              'Allergist/Immunologist',
              'Anesthesiologist',
              'Cardiac Electrophysiologist',
              'Cardiologist',
              'Cardiothoracic Surgeon',
              'Child/Adolescent Psychiatry',
              'Chiropractor',
              'Clinical Social Worker',
              'Colorectal Surgeon',
              'Correactology',
              'Cosmetic Medicine',
              'Counselor Mental Health',
              'Counselor Professional',
              'Counselor',
              'Dentist',
              'Diabetology',
              'Dermatologist',
              'Diagnostic Medical Sonographer',
              'Dietitian, Registered',
              'Ear-Nose-Throat Specialist (ENT)',
              'Emergency Medicine Physician',
              'Endocrinologist',
              'Endodontist',
              'Epidemiologist',
              'Family Practitioner',
              'Gastroenterologist',
              'General Practice',
              'General Surgeon',
              'Geneticist',
              'Geriatrician',
              'Gerontologist',
              'Gynecologist (no OB)',
              'Gynegologic Oncologist',
              'Hand Surgeon',
              'Hematologist',
              'Home Care',
              'Hospice',
              'Hospitalist',
              'Infectious Disease Specialist',
              'Integrative and Functional Medicine',
              'Integrative Medicine',
              'Internist',
              'Interventional Radiology',
              'Laboratory Medicine Specialist',
              'Laser Surgery',
              'Massage Therapist',
              'Naturopathic Physician',
              'Neonatologist',
              'Nephrologist',
              'Neurologist',
              'Neuropsychology',
              'Neurosurgeon',
              'Not Actively Practicing',
              'Nuclear Medicine Specialist',
              'Nurse Practitioner',
              'Nursing',
              'Nutritionist',
              'Obstetrician/Gynecologist',
              'Occupational Medicine',
              'Occupational Therapist',
              'Oncologist',
              'Ophthalmologist',
              'Optometrist',
              'Oral Surgeon',
              'Orofacial Pain',
              'Orthodontist',
              'Orthopedic Surgeon',
              'Orthotist',
              'Other',
              'Pain Management Specialist',
              'Pathologist',
              'Pediatric Dentist',
              'Pediatric Gastroenterology',
              'Pediatric Surgeon',
              'Pediatrician',
              'Perinatologist',
              'Periodontist',
              'Physical Medicine and Rehab Specialist',
              'Physical Therapist',
              'Physician Assistant',
              'Plastic Surgeon',
              'Podiatrist',
              'Preventive-Aging Medicine',
              'Preventive Medicine/Occupational-Environmental Medicine',
              'Primary Care Physician',
              'Prosthetist',
              'Prosthodontist',
              'Psychiatrist',
              'Psychologist',
              'Public Health Professional',
              'Pulmonologist',
              'Radiation Oncologist',
              'Radiologist',
              'Registered Nurse',
              'Religious Nonmedical Practitioner',
              'Reproductive Endocrinologist',
              'Reproductive Medicine',
              'Rheumatologist',
              'Sleep Medicine',
              'Speech-Language Pathologist',
              'Sports Medicine Specialist',
              'Urologist',
              'Urgent Care',
              'Vascular Surgeon',
            ]),
            v.description(
              "Can be one of following, `''`, `'Acupuncture'`, `'Advanced Practice Midwife'`, `'Aesthetic Medicine'`, `'Aesthetician'`, `'Allergist/Immunologist'`, `'Anesthesiologist'`, `'Cardiac Electrophysiologist'`, `'Cardiologist'`, `'Cardiothoracic Surgeon'`, `'Child/Adolescent Psychiatry'`, `'Chiropractor'`, `'Clinical Social Worker'`, `'Colorectal Surgeon'`, `'Correactology'`, `'Cosmetic Medicine'`, `'Counselor Mental Health'`, `'Counselor Professional'`, `'Counselor'`, `'Dentist'`, `'Diabetology'`, `'Dermatologist'`, `'Diagnostic Medical Sonographer'`, `'Dietitian, Registered'`, `'Ear-Nose-Throat Specialist (ENT)'`, `'Emergency Medicine Physician'`, `'Endocrinologist'`, `'Endodontist'`, `'Epidemiologist'`, `'Family Practitioner'`, `'Gastroenterologist'`, `'General Practice'`, `'General Surgeon'`, `'Geneticist'`, `'Geriatrician'`, `'Gerontologist'`, `'Gynecologist (no OB)'`, `'Gynegologic Oncologist'`, `'Hand Surgeon'`, `'Hematologist'`, `'Home Care'`, `'Hospice'`, `'Hospitalist'`, `'Infectious Disease Specialist'`, `'Integrative and Functional Medicine'`, `'Integrative Medicine'`, `'Internist'`, `'Interventional Radiology'`, `'Laboratory Medicine Specialist'`, `'Laser Surgery'`, `'Massage Therapist'`, `'Naturopathic Physician'`, `'Neonatologist'`, `'Nephrologist'`, `'Neurologist'`, `'Neuropsychology'`, `'Neurosurgeon'`, `'Not Actively Practicing'`, `'Nuclear Medicine Specialist'`, `'Nurse Practitioner'`, `'Nursing'`, `'Nutritionist'`, `'Obstetrician/Gynecologist'`, `'Occupational Medicine'`, `'Occupational Therapist'`, `'Oncologist'`, `'Ophthalmologist'`, `'Optometrist'`, `'Oral Surgeon'`, `'Orofacial Pain'`, `'Orthodontist'`, `'Orthopedic Surgeon'`, `'Orthotist'`, `'Other'`, `'Pain Management Specialist'`, `'Pathologist'`, `'Pediatric Dentist'`, `'Pediatric Gastroenterology'`, `'Pediatric Surgeon'`, `'Pediatrician'`, `'Perinatologist'`, `'Periodontist'`, `'Physical Medicine and Rehab Specialist'`, `'Physical Therapist'`, `'Physician Assistant'`, `'Plastic Surgeon'`, `'Podiatrist'`, `'Preventive-Aging Medicine'`, `'Preventive Medicine/Occupational-Environmental Medicine'`, `'Primary Care Physician'`, `'Prosthetist'`, `'Prosthodontist'`, `'Psychiatrist'`, `'Psychologist'`, `'Public Health Professional'`, `'Pulmonologist'`, `'Radiation Oncologist'`, `'Radiologist'`, `'Registered Nurse'`, `'Religious Nonmedical Practitioner'`, `'Reproductive Endocrinologist'`, `'Reproductive Medicine'`, `'Rheumatologist'`, `'Sleep Medicine'`, `'Speech-Language Pathologist'`, `'Sports Medicine Specialist'`, `'Urologist'`, `'Urgent Care'`, `'Vascular Surgeon'`",
            ),
          ),
          suffix: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description(''),
    ),
  ),
  referring_source: v.optional(v.pipe(v.string(), v.description('Referring source.'))),
  responsible_party_email: v.optional(v.pipe(v.string(), v.description(''))),
  responsible_party_name: v.optional(v.pipe(v.string(), v.description(''))),
  responsible_party_phone: v.optional(v.pipe(v.string(), v.description(''))),
  responsible_party_relation: v.optional(v.pipe(v.string(), v.description(''))),
  secondary_insurance: v.optional(
    v.pipe(
      v.partial(
        v.object({
          insurance_claim_office_number: v.pipe(
            v.string(),
            v.description('Insurance office phone number'),
          ),
          insurance_company: v.pipe(v.string(), v.description('')),
          insurance_group_name: v.pipe(v.string(), v.description('')),
          insurance_group_number: v.pipe(v.string(), v.description('')),
          insurance_id_number: v.pipe(v.string(), v.description('')),
          insurance_payer_id: v.pipe(v.string(), v.description('')),
          insurance_plan_name: v.pipe(v.string(), v.description('Name of insurance plan.')),
          insurance_plan_type: v.pipe(
            v.picklist([
              '',
              'AM',
              'BL',
              'CH',
              'CI',
              '17',
              'DS',
              '14',
              'FI',
              'HM',
              '16',
              '15',
              'LM',
              'MC',
              'MA',
              'MB',
              'ZZ',
              'OF',
              '11',
              '13',
              '12',
              'TV',
              'VA',
              'WC',
            ]),
            v.description(''),
          ),
          is_subscriber_the_patient: v.pipe(
            v.boolean(),
            v.description(
              "True if the insurance policy is under patient's own name. Defaults to true",
            ),
          ),
          patient_relationship_to_subscriber: v.pipe(
            v.picklist([
              '',
              '01',
              '04',
              '05',
              '07',
              '10',
              '15',
              '17',
              '19',
              '20',
              '21',
              '22',
              '23',
              '24',
              '29',
              '32',
              '33',
              '36',
              '39',
              '40',
              '41',
              '43',
              '53',
              '76',
              'G8',
            ]),
            v.description('HCFA/1500 individual relationship code'),
          ),
          photo_back: v.pipe(v.string(), v.description('Photo of back of insurance card')),
          photo_front: v.pipe(v.string(), v.description('Photo of front of insurance card')),
          subscriber_address: v.pipe(v.string(), v.description('')),
          subscriber_city: v.pipe(v.string(), v.description('')),
          subscriber_country: v.pipe(
            v.picklist([
              '',
              'AF',
              'AX',
              'AL',
              'DZ',
              'AS',
              'AD',
              'AO',
              'AI',
              'AQ',
              'AG',
              'AR',
              'AM',
              'AW',
              'AU',
              'AT',
              'AZ',
              'BS',
              'BH',
              'BD',
              'BB',
              'BY',
              'BE',
              'BZ',
              'BJ',
              'BM',
              'BT',
              'BO',
              'BQ',
              'BA',
              'BW',
              'BV',
              'BR',
              'IO',
              'BN',
              'BG',
              'BF',
              'BI',
              'KH',
              'CM',
              'CA',
              'CV',
              'KY',
              'CF',
              'TD',
              'CL',
              'CN',
              'CX',
              'CC',
              'CO',
              'KM',
              'CG',
              'CD',
              'CK',
              'CR',
              'CI',
              'HR',
              'CU',
              'CW',
              'CY',
              'CZ',
              'CYM',
              'DK',
              'DJ',
              'DM',
              'DO',
              'EC',
              'EG',
              'SV',
              'GQ',
              'ER',
              'EE',
              'ET',
              'FK',
              'FO',
              'FJ',
              'FI',
              'FR',
              'GF',
              'PF',
              'TF',
              'GA',
              'GM',
              'GE',
              'DE',
              'GH',
              'GI',
              'GR',
              'GL',
              'GD',
              'GP',
              'GU',
              'GT',
              'GG',
              'GN',
              'GW',
              'GY',
              'HT',
              'HM',
              'VA',
              'HN',
              'HK',
              'HU',
              'IS',
              'IN',
              'ID',
              'IR',
              'IQ',
              'IE',
              'IM',
              'IL',
              'IT',
              'JM',
              'JP',
              'JE',
              'JO',
              'KZ',
              'KE',
              'KI',
              'KP',
              'KR',
              'XK',
              'KW',
              'KG',
              'LA',
              'LV',
              'LB',
              'LS',
              'LR',
              'LY',
              'LI',
              'LT',
              'LU',
              'MO',
              'MK',
              'MG',
              'MW',
              'MY',
              'MV',
              'ML',
              'MT',
              'MH',
              'MQ',
              'MR',
              'MU',
              'YT',
              'MX',
              'FM',
              'MD',
              'MC',
              'MN',
              'ME',
              'MS',
              'MA',
              'MZ',
              'MM',
              'NA',
              'NR',
              'NP',
              'NL',
              'NC',
              'NZ',
              'NI',
              'NE',
              'NG',
              'NU',
              'NF',
              'MP',
              'NO',
              'OM',
              'PK',
              'PW',
              'PS',
              'PA',
              'PG',
              'PY',
              'PE',
              'PH',
              'PN',
              'PL',
              'PT',
              'PR',
              'QA',
              'RE',
              'RO',
              'RU',
              'RW',
              'BL',
              'SH',
              'KN',
              'LC',
              'MF',
              'PM',
              'VC',
              'WS',
              'SM',
              'ST',
              'SA',
              'SN',
              'RS',
              'SC',
              'SL',
              'SG',
              'SX',
              'SK',
              'SI',
              'SB',
              'SO',
              'ZA',
              'GS',
              'SS',
              'ES',
              'LK',
              'SD',
              'SR',
              'SJ',
              'SZ',
              'SE',
              'CH',
              'SY',
              'TW',
              'TJ',
              'TZ',
              'TH',
              'TL',
              'TG',
              'TK',
              'TO',
              'TT',
              'TN',
              'TR',
              'TM',
              'TC',
              'TV',
              'UG',
              'UA',
              'AE',
              'GB',
              'US',
              'UM',
              'UY',
              'UZ',
              'VU',
              'VE',
              'VN',
              'VG',
              'VI',
              'WF',
              'EH',
              'YE',
              'ZM',
              'ZW',
            ]),
            v.description('Two-letter country code'),
          ),
          subscriber_date_of_birth: v.pipe(v.string(), v.description('')),
          subscriber_first_name: v.pipe(v.string(), v.description('')),
          subscriber_gender: v.pipe(
            v.picklist(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']),
            v.description('One of `"Male"` or `"Female"`'),
          ),
          subscriber_last_name: v.pipe(v.string(), v.description('')),
          subscriber_middle_name: v.pipe(v.string(), v.description('')),
          subscriber_social_security: v.pipe(v.string(), v.description('')),
          subscriber_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description('Two-letter state code'),
          ),
          subscriber_suffix: v.pipe(v.string(), v.description('E.g. `"II"` or `"III"`')),
          subscriber_zip_code: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description(
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
      ),
    ),
  ),
  social_security_number: v.optional(v.pipe(v.string(), v.description(''))),
  state: v.optional(v.pipe(v.string(), v.description('Two-letter abbreviation'))),
  tertiary_insurance: v.optional(
    v.pipe(
      v.partial(
        v.object({
          insurance_claim_office_number: v.pipe(
            v.string(),
            v.description('Insurance office phone number'),
          ),
          insurance_company: v.pipe(v.string(), v.description('')),
          insurance_group_name: v.pipe(v.string(), v.description('')),
          insurance_group_number: v.pipe(v.string(), v.description('')),
          insurance_id_number: v.pipe(v.string(), v.description('')),
          insurance_payer_id: v.pipe(v.string(), v.description('')),
          insurance_plan_name: v.pipe(v.string(), v.description('Name of insurance plan.')),
          insurance_plan_type: v.pipe(
            v.picklist([
              '',
              'AM',
              'BL',
              'CH',
              'CI',
              '17',
              'DS',
              '14',
              'FI',
              'HM',
              '16',
              '15',
              'LM',
              'MC',
              'MA',
              'MB',
              'ZZ',
              'OF',
              '11',
              '13',
              '12',
              'TV',
              'VA',
              'WC',
            ]),
            v.description(''),
          ),
          is_subscriber_the_patient: v.pipe(
            v.boolean(),
            v.description(
              "True if the insurance policy is under patient's own name. Defaults to true",
            ),
          ),
          patient_relationship_to_subscriber: v.pipe(
            v.picklist([
              '',
              '01',
              '04',
              '05',
              '07',
              '10',
              '15',
              '17',
              '19',
              '20',
              '21',
              '22',
              '23',
              '24',
              '29',
              '32',
              '33',
              '36',
              '39',
              '40',
              '41',
              '43',
              '53',
              '76',
              'G8',
            ]),
            v.description('HCFA/1500 individual relationship code'),
          ),
          photo_back: v.pipe(v.string(), v.description('Photo of back of insurance card')),
          photo_front: v.pipe(v.string(), v.description('Photo of front of insurance card')),
          subscriber_address: v.pipe(v.string(), v.description('')),
          subscriber_city: v.pipe(v.string(), v.description('')),
          subscriber_country: v.pipe(
            v.picklist([
              '',
              'AF',
              'AX',
              'AL',
              'DZ',
              'AS',
              'AD',
              'AO',
              'AI',
              'AQ',
              'AG',
              'AR',
              'AM',
              'AW',
              'AU',
              'AT',
              'AZ',
              'BS',
              'BH',
              'BD',
              'BB',
              'BY',
              'BE',
              'BZ',
              'BJ',
              'BM',
              'BT',
              'BO',
              'BQ',
              'BA',
              'BW',
              'BV',
              'BR',
              'IO',
              'BN',
              'BG',
              'BF',
              'BI',
              'KH',
              'CM',
              'CA',
              'CV',
              'KY',
              'CF',
              'TD',
              'CL',
              'CN',
              'CX',
              'CC',
              'CO',
              'KM',
              'CG',
              'CD',
              'CK',
              'CR',
              'CI',
              'HR',
              'CU',
              'CW',
              'CY',
              'CZ',
              'CYM',
              'DK',
              'DJ',
              'DM',
              'DO',
              'EC',
              'EG',
              'SV',
              'GQ',
              'ER',
              'EE',
              'ET',
              'FK',
              'FO',
              'FJ',
              'FI',
              'FR',
              'GF',
              'PF',
              'TF',
              'GA',
              'GM',
              'GE',
              'DE',
              'GH',
              'GI',
              'GR',
              'GL',
              'GD',
              'GP',
              'GU',
              'GT',
              'GG',
              'GN',
              'GW',
              'GY',
              'HT',
              'HM',
              'VA',
              'HN',
              'HK',
              'HU',
              'IS',
              'IN',
              'ID',
              'IR',
              'IQ',
              'IE',
              'IM',
              'IL',
              'IT',
              'JM',
              'JP',
              'JE',
              'JO',
              'KZ',
              'KE',
              'KI',
              'KP',
              'KR',
              'XK',
              'KW',
              'KG',
              'LA',
              'LV',
              'LB',
              'LS',
              'LR',
              'LY',
              'LI',
              'LT',
              'LU',
              'MO',
              'MK',
              'MG',
              'MW',
              'MY',
              'MV',
              'ML',
              'MT',
              'MH',
              'MQ',
              'MR',
              'MU',
              'YT',
              'MX',
              'FM',
              'MD',
              'MC',
              'MN',
              'ME',
              'MS',
              'MA',
              'MZ',
              'MM',
              'NA',
              'NR',
              'NP',
              'NL',
              'NC',
              'NZ',
              'NI',
              'NE',
              'NG',
              'NU',
              'NF',
              'MP',
              'NO',
              'OM',
              'PK',
              'PW',
              'PS',
              'PA',
              'PG',
              'PY',
              'PE',
              'PH',
              'PN',
              'PL',
              'PT',
              'PR',
              'QA',
              'RE',
              'RO',
              'RU',
              'RW',
              'BL',
              'SH',
              'KN',
              'LC',
              'MF',
              'PM',
              'VC',
              'WS',
              'SM',
              'ST',
              'SA',
              'SN',
              'RS',
              'SC',
              'SL',
              'SG',
              'SX',
              'SK',
              'SI',
              'SB',
              'SO',
              'ZA',
              'GS',
              'SS',
              'ES',
              'LK',
              'SD',
              'SR',
              'SJ',
              'SZ',
              'SE',
              'CH',
              'SY',
              'TW',
              'TJ',
              'TZ',
              'TH',
              'TL',
              'TG',
              'TK',
              'TO',
              'TT',
              'TN',
              'TR',
              'TM',
              'TC',
              'TV',
              'UG',
              'UA',
              'AE',
              'GB',
              'US',
              'UM',
              'UY',
              'UZ',
              'VU',
              'VE',
              'VN',
              'VG',
              'VI',
              'WF',
              'EH',
              'YE',
              'ZM',
              'ZW',
            ]),
            v.description('Two-letter country code'),
          ),
          subscriber_date_of_birth: v.pipe(v.string(), v.description('')),
          subscriber_first_name: v.pipe(v.string(), v.description('')),
          subscriber_gender: v.pipe(
            v.picklist(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']),
            v.description('One of `"Male"` or `"Female"`'),
          ),
          subscriber_last_name: v.pipe(v.string(), v.description('')),
          subscriber_middle_name: v.pipe(v.string(), v.description('')),
          subscriber_social_security: v.pipe(v.string(), v.description('')),
          subscriber_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description('Two-letter state code'),
          ),
          subscriber_suffix: v.pipe(v.string(), v.description('E.g. `"II"` or `"III"`')),
          subscriber_zip_code: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description(
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
      ),
    ),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  workers_comp_insurance: v.optional(
    v.pipe(
      v.partial(
        v.object({
          property_and_casualty_agency_claim_number: v.pipe(v.string(), v.description('')),
          workers_comp_carrier_code: v.pipe(v.string(), v.description('')),
          workers_comp_case_number: v.pipe(v.string(), v.description('')),
          workers_comp_company: v.pipe(v.string(), v.description('')),
          workers_comp_date_of_accident: v.pipe(v.string(), v.description('')),
          workers_comp_group_name: v.pipe(v.string(), v.description('')),
          workers_comp_group_number: v.pipe(v.string(), v.description('')),
          workers_comp_notes: v.pipe(v.string(), v.description('')),
          workers_comp_payer_address: v.pipe(v.string(), v.description('')),
          workers_comp_payer_city: v.pipe(v.string(), v.description('')),
          workers_comp_payer_id: v.pipe(v.string(), v.description('')),
          workers_comp_payer_state: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description(''),
          ),
          workers_comp_payer_zip: v.pipe(v.string(), v.description('')),
          workers_comp_state_of_occurrence: v.pipe(
            v.picklist([
              'AL',
              'AK',
              'AS',
              'AZ',
              'AR',
              'AA',
              'AE',
              'AP',
              'CA',
              'CO',
              'CT',
              'DE',
              'DC',
              'FL',
              'GA',
              'GU',
              'HI',
              'ID',
              'IL',
              'IN',
              'IA',
              'KS',
              'KY',
              'LA',
              'ME',
              'MD',
              'MA',
              'MI',
              'MN',
              'MS',
              'MO',
              'MT',
              'NE',
              'NV',
              'NH',
              'NJ',
              'NM',
              'NY',
              'NC',
              'ND',
              'MP',
              'OH',
              'OK',
              'OR',
              'PA',
              'PR',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VT',
              'VI',
              'VA',
              'WA',
              'WV',
              'WI',
              'WY',
            ]),
            v.description(''),
          ),
          workers_comp_wcb: v.pipe(v.string(), v.description('')),
          workers_comp_wcb_rating_code: v.pipe(v.string(), v.description('')),
        }),
      ),
      v.description(''),
    ),
  ),
  zip_code: v.optional(v.pipe(v.string(), v.description(''))),
})

export type Patient = v.InferOutput<typeof PatientSchema>

export const PatientAllergySchema = v.object({
  description: v.optional(
    v.pipe(v.string(), v.description('Description of the allergy, such as `"Cat hair"`')),
  ),
  doctor: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Id of the doctor who diagnosed the allergy'),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  notes: v.optional(v.pipe(v.string(), v.description('Any additional notes from the provider'))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  reaction: v.optional(
    v.pipe(
      v.string(),
      v.description('Short description of the patient\'s allergic reaction, such as `"Hives"`'),
    ),
  ),
  rxnorm: v.optional(
    v.pipe(
      v.string(),
      v.description('If the allergy is a drug allergy, this is the RxNorm code of the drug'),
    ),
  ),
  snomed_reaction: v.optional(
    v.pipe(
      v.picklist([
        '',
        '14669001',
        '39579001',
        '57676002',
        '43724002',
        '49727002',
        '386661006',
        '25064002',
        '247472004',
        '271795006',
        '68962001',
        '68235000',
        '422587007',
        '95388000',
        '271807003',
        '271825005',
        '64531003',
        '267036007',
        '162397003',
        '65124004',
      ]),
      v.description(
        'SNOMED code for the reaction. For possible SnoMED codes, please see [this link from PHIN VADS](https://phinvads.cdc.gov/vads/ViewValueSet.action?id=896AABB4-5ACD-DE11-913D-0015173D1785)',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('One of `"active"`, `"inactive"`. If absent in `POST`, default to `"active"`'),
    ),
  ),
})

export type PatientAllergy = v.InferOutput<typeof PatientAllergySchema>

export const PatientAmendmentSchema = v.object({
  amendment_file: v.pipe(
    v.string(),
    v.description("A PDF file containing the amended information for the patient's record"),
  ),
  amendment_name: v.pipe(v.string(), v.description('')),
  appointment: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the appointment to which the amendment applies, if any. If present, the `amendment_file` will be appended to the clinical note for this appointment.',
      ),
    ),
  ),
  comments: v.optional(v.pipe(v.string(), v.description(''))),
  doctor: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the doctor who owns the amendment'),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  patient: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the patient to whom the amendment applies'),
  ),
})

export type PatientAmendment = v.InferOutput<typeof PatientAmendmentSchema>

export const PatientCommunicationSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.description('Code from different code system'))),
  code_system: v.optional(v.pipe(v.string(), v.description('Can be `SNOMEDCT`, `LOINC`'))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  effective_time: v.optional(v.pipe(v.string(), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  value_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code from different code system represent communication value'),
    ),
  ),
  value_code_system: v.optional(
    v.pipe(v.string(), v.description('Can be `SNOMEDCT`, `ICD10CM`, `LOINC`')),
  ),
  value_name: v.optional(
    v.pipe(v.string(), v.description('Description of value'), v.metadata({ readOnly: true })),
  ),
})

export type PatientCommunication = v.InferOutput<typeof PatientCommunicationSchema>

export const PatientDrugSchema = v.object({
  appointment: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Appointment ID corresponding to the initial prescription'),
    ),
  ),
  date_prescribed: v.optional(v.pipe(v.string(), v.description(''))),
  date_started_taking: v.optional(v.pipe(v.string(), v.description(''))),
  date_stopped_taking: v.optional(v.pipe(v.string(), v.description(''))),
  daw: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, the prescription should be dispensed as written and not substituted'),
    ),
  ),
  dispense_quantity: v.optional(v.pipe(v.number(), v.description(''))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('Prescribing doctor ID')),
  dosage_quantity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Please note, this used to be an decimal field, you can still pass decimal value to it. Or you can pass in some formatted string if needed.',
      ),
    ),
  ),
  dosage_units: v.optional(v.pipe(v.string(), v.description(''))),
  frequency: v.optional(v.pipe(v.string(), v.description('Frequency pf administration'))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  indication: v.optional(v.pipe(v.string(), v.description(''))),
  name: v.optional(v.pipe(v.string(), v.description(''))),
  ndc: v.optional(v.pipe(v.string(), v.description(''))),
  notes: v.optional(v.pipe(v.string(), v.description('Any additional notes from the provider'))),
  number_refills: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  order_status: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Ordered',
        'Administered during visit',
        'Electronic eRx Sent',
        'Phoned into Pharmacy',
        'Faxed to Pharmacy',
        'Paper Rx',
        'Prescription Printed',
        'Discontinued',
        'Prescribed by other Dr',
        'Over the Counter',
      ]),
      v.description(
        'One of `""`, `"Ordered"`, `"Administered during visit"`, `"Electronic eRx Sent"`, `"Phoned into Pharmacy"`, `"Faxed to Pharmacy"`, `"Paper Rx"`, `"Prescription Printed"`, `"Discontinued"`, `"Prescribed by other Dr"` or `"Over the Counter"`. If omitted in writing, default to `""`',
      ),
    ),
  ),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  pharmacy_note: v.optional(v.pipe(v.string(), v.description(''))),
  prn: v.optional(
    v.pipe(v.boolean(), v.description('If `True`, the medication should be taken when necessary')),
  ),
  route: v.optional(v.pipe(v.string(), v.description('Route of administration'))),
  rxnorm: v.optional(v.pipe(v.string(), v.description('RxNorm code for the medication'))),
  signature_note: v.optional(v.pipe(v.string(), v.description(''))),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'If present, one of `"active"` or `"inactive"`. If omitted in writing, default to `"active"`',
      ),
    ),
  ),
})

export type PatientDrug = v.InferOutput<typeof PatientDrugSchema>

export const PatientFlagTypeSchema = v.object({
  archived: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates the flag type is soft-deleted and should not be used'),
      v.metadata({ readOnly: true }),
    ),
  ),
  color: v.optional(v.pipe(v.string(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('Doctor who owns the flag type')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('Name of the patient flag type')),
  priority: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Priority of the flag type')),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type PatientFlagType = v.InferOutput<typeof PatientFlagTypeSchema>

export const PatientInterventionSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.description('Code from different code system'))),
  code_system: v.optional(
    v.pipe(v.string(), v.description('Can be `SNOMEDCT`, `HCPCS`, `CPT`, `ICD10CM`')),
  ),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  effective_time: v.optional(v.pipe(v.string(), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Description of intervention'),
      v.metadata({ readOnly: true }),
    ),
  ),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  value_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code from different code system represent intervention value'),
    ),
  ),
  value_code_system: v.optional(
    v.pipe(v.string(), v.description('Can be `SNOMEDCT`, `ICD10CM`, `LOINC`')),
  ),
  value_name: v.optional(
    v.pipe(v.string(), v.description('Description of value'), v.metadata({ readOnly: true })),
  ),
})

export type PatientIntervention = v.InferOutput<typeof PatientInterventionSchema>

export const PatientLabResultSetSchema = v.object({
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  date_test_performed: v.optional(v.pipe(v.string(), v.description('Date of lab test.'))),
  doctor_comments: v.optional(
    v.pipe(v.string(), v.description('Comment from the doctor on lab result.')),
  ),
  doctor_signoff: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Check this box when the doctor has reviewed the lab result and taken appropriate action.',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  lab_abnormal_flag: v.optional(
    v.pipe(
      v.picklist([
        '',
        'L',
        'H',
        'LL',
        'HH',
        '<',
        '>',
        'N',
        'A',
        'AA',
        'null',
        'U',
        'D',
        'B',
        'W',
        'S',
        'R',
        'I',
        'MS',
        'VS',
      ]),
      v.description('HL7 codified abnormal flag for the result.'),
    ),
  ),
  lab_imported_from_ccr: v.optional(
    v.pipe(
      v.string(),
      v.description('Imported CCR document that contains lab results.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  lab_normal_range: v.optional(v.pipe(v.string(), v.description(''))),
  lab_normal_range_units: v.optional(v.pipe(v.string(), v.description(''))),
  lab_order_status: v.optional(
    v.pipe(
      v.picklist([
        '',
        'Order Entered',
        'Discontinued',
        'In Progress',
        'Results Received',
        'Results Reviewed with Patient',
        'Paper Order',
      ]),
      v.description('Status of the lab order.'),
    ),
  ),
  lab_result_value: v.optional(v.pipe(v.string(), v.description(''))),
  lab_result_value_as_float: v.optional(v.pipe(v.number(), v.description(''))),
  lab_result_value_units: v.optional(v.pipe(v.string(), v.description(''))),
  loinc_code: v.optional(v.pipe(v.string(), v.description(''))),
  ordering_doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  scanned_in_result: v.optional(
    v.pipe(
      v.string(),
      v.description('Scanned in PDF for this lab result (optional).'),
      v.metadata({ readOnly: true }),
    ),
  ),
  title: v.optional(v.pipe(v.string(), v.description(''))),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type PatientLabResultSet = v.InferOutput<typeof PatientLabResultSetSchema>

export const PatientMessageSchema = v.object({
  attachments: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              attachment: v.pipe(v.string(), v.description('')),
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description(''),
    ),
  ),
  body: v.optional(v.pipe(v.string(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  message: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  subject: v.pipe(v.string(), v.description('')),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type PatientMessage = v.InferOutput<typeof PatientMessageSchema>

export const PatientPhysicalExamSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.description('Code from different code system'))),
  code_system: v.optional(v.pipe(v.string(), v.description('Can be `SNOMEDCT`, `LOINC`'))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  effective_time: v.optional(v.pipe(v.string(), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Description of physical exam'),
      v.metadata({ readOnly: true }),
    ),
  ),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  value_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code from different code system represent physical exam value'),
    ),
  ),
  value_code_system: v.optional(
    v.pipe(v.string(), v.description('Can be `SNOMEDCT`, `ICD10CM`, `LOINC`')),
  ),
  value_name: v.optional(
    v.pipe(v.string(), v.description('Description of value'), v.metadata({ readOnly: true })),
  ),
})

export type PatientPhysicalExam = v.InferOutput<typeof PatientPhysicalExamSchema>

export const PatientProblemSchema = v.object({
  date_changed: v.optional(v.pipe(v.string(), v.description(''))),
  date_diagnosis: v.optional(v.pipe(v.string(), v.description(''))),
  date_onset: v.optional(v.pipe(v.string(), v.description(''))),
  description: v.optional(v.pipe(v.string(), v.description(''))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  icd_code: v.optional(v.pipe(v.string(), v.description('ICD9 or ICD10 code for the problem'))),
  icd_version: v.optional(
    v.pipe(
      v.picklist(['9', '10']),
      v.description('Either `9` or `10`. If omitted in writing, default to 10.'),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  info_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'External URL with more information about the problem, intended for patient education',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Name of the problem'))),
  notes: v.optional(v.pipe(v.string(), v.description('Any additional notes by the provider'))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  snomed_ct_code: v.optional(v.pipe(v.string(), v.description('SnoMED code for the problem'))),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive', 'resolved']),
      v.description(
        'Either `active`, `inactive` or `resolved`. If omitted in writing, default to `active`',
      ),
    ),
  ),
})

export type PatientProblem = v.InferOutput<typeof PatientProblemSchema>

export const PatientRiskAssessmentSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.description(''))),
  code_system: v.optional(v.pipe(v.string(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  effective_time: v.optional(v.pipe(v.string(), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  value_code: v.optional(v.pipe(v.string(), v.description(''))),
  value_code_system: v.optional(v.pipe(v.string(), v.description(''))),
  value_name: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type PatientRiskAssessment = v.InferOutput<typeof PatientRiskAssessmentSchema>

export const PatientVaccineRecordSchema = v.object({
  administered_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of `/api/offices` where the administration happened'),
    ),
  ),
  administered_by: v.optional(
    v.pipe(v.string(), v.description('ID of `/api/users` who performs the administration')),
  ),
  administration_start: v.optional(
    v.pipe(v.string(), v.description('Datetime when the administration starts')),
  ),
  amount: v.optional(v.pipe(v.number(), v.description('Amount of vaccine administered'))),
  comments: v.optional(v.pipe(v.string(), v.description(''))),
  completion_status: v.optional(
    v.pipe(
      v.picklist(['CP', 'RE', 'NA', 'PA']),
      v.description(
        'Vaccination status, can be `CP`(Complete), `RE`(Refused), `NA`(Not administered), `PA`(Partially administered)',
      ),
    ),
  ),
  consent_form: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Consent form related with vaccine record'),
    ),
  ),
  cpt_code: v.optional(v.pipe(v.string(), v.description('Vaccine cpt code'))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  cvx_code: v.pipe(v.string(), v.description('Vaccine cvx code')),
  doses: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(''),
                v.metadata({ readOnly: true }),
              ),
              max_age_months: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              min_age_months: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              title: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description('Vaccine dose ID'),
        ),
      ),
      v.description('Vaccine dose IDs received in consent form signed hook'),
    ),
  ),
  entered_by: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of user who created the record'),
      v.metadata({ readOnly: true }),
    ),
  ),
  funding_eligibility: v.optional(
    v.pipe(
      v.picklist(['V01', 'V02', 'V03', 'V04', 'V05', 'V07']),
      v.description('The funding program that should pay for a given immunization'),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('')),
  next_dose_date: v.optional(v.pipe(v.string(), v.description('Date for next dose of vaccine'))),
  observed_immunity: v.optional(
    v.pipe(
      v.picklist([
        '398102009',
        '409498004',
        '397428000',
        '18624000',
        '91428005',
        '271511000',
        '240532009',
        '6142004',
        '52947006',
        '14189004',
        '23511006',
        '36989005',
        '27836007',
        '16814004',
        '14168008',
        '36653000',
        '76902006',
        '66071002',
        '4834000',
        '111852003',
        '38907003',
        '40468003',
        '16541001',
      ]),
      v.description(''),
    ),
  ),
  ordering_doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  record_source: v.optional(
    v.pipe(v.picklist(['00', '01', '02', '03', '04', '05', '06', '07', '08']), v.description('')),
  ),
  route: v.optional(v.pipe(v.string(), v.description(''))),
  site: v.optional(v.pipe(v.string(), v.description(''))),
  units: v.optional(v.pipe(v.string(), v.description(''))),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  vaccine_inventory: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of `/api/vaccine_inventories` the vaccine is from'),
    ),
  ),
  vis: v.optional(
    v.pipe(
      v.string(),
      v.description('Related vaccine information statement'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type PatientVaccineRecord = v.InferOutput<typeof PatientVaccineRecordSchema>

export const PhoneCallLogSchema = v.object({
  appointment: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Appointment related with the phone call log'),
    ),
  ),
  archived: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If this phone call log is archived or not'),
      v.metadata({ readOnly: true }),
    ),
  ),
  author: v.optional(
    v.pipe(v.string(), v.description('Author of post.'), v.metadata({ readOnly: true })),
  ),
  cash_charged: v.optional(v.pipe(v.number(), v.description('Amount of cash needs to be charged'))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  duration: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration of the phone call')),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  message: v.optional(v.pipe(v.string(), v.description('Additional message for the phone call'))),
  patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  scheduled_time: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Date of phone call, if `appointment` is set, this field will be set as the `scheduled_time` of that appointment',
      ),
    ),
  ),
  title: v.optional(v.pipe(v.string(), v.description('Title of this log'))),
  type: v.optional(v.pipe(v.string(), v.description('Type of phone call log'))),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type PhoneCallLog = v.InferOutput<typeof PhoneCallLogSchema>

export const PrescriptionMessageSchema = v.partial(
  v.object({
    created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    json_data: v.pipe(
      v.string(),
      v.description(
        'Data sent along with `NewRx`, `RefillRequest`, and `RefillResponses` messages. The format varies, but most likely it will contain `BenefitsCoordination` section with insurance info and `MedicationPrescribed` with medication info. `Patient`, `Pharmacy`, and `Prescriber` are also usually present.',
      ),
      v.metadata({ readOnly: true }),
    ),
    message_direction: v.pipe(
      v.picklist(['I', 'O']),
      v.description('Possible values are `Outgoing` and `Incoming`.'),
      v.metadata({ readOnly: true }),
    ),
    message_status: v.pipe(
      v.string(),
      v.description(
        'Message status for Incoming and Outgoing values. Success message for message_type are: `NewRx` : `Sent`, `RefillRequest` : `Received`, `RefillResponse` : `Sent`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    message_type: v.pipe(
      v.string(),
      v.description(
        'Possible values are `NewRx` for outgoing new prescriptions, `RefillRequest` for incoming refill requests, `RefillResponse` for outgoing refill responses, `Error` for incoming errors, `Status` and `Verify` for incoming status reports from Surescripts.',
      ),
    ),
    parent_message: v.pipe(
      v.string(),
      v.description(
        'Refers to the parent message, used for refill responses and incoming error/status reports.',
      ),
      v.metadata({ readOnly: true }),
    ),
    patient: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('An optional field which refers to a patient.'),
    ),
    pharmacy: v.pipe(v.string(), v.description('NCPDPID allocated #ID of the Pharmacy')),
  }),
)

export type PrescriptionMessage = v.InferOutput<typeof PrescriptionMessageSchema>

export const ReminderProfileSchema = v.object({
  doctor: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Doctor who created the profile. Other doctors in the practice group may have access to their profiles',
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.optional(v.pipe(v.string(), v.description(''))),
  reminders: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            type: v.pipe(
              v.picklist(['email', 'sms', 'phone', 'auto_call']),
              v.description('One of `"email"`, `"sms"` or `"auto_call"`'),
            ),
            unit: v.pipe(
              v.picklist(['minutes', 'hours', 'days', 'weeks']),
              v.description('One of `"email"`, `"sms"` or `"auto_call"`'),
            ),
          }),
        ),
        v.description('Array of reminders'),
      ),
    ),
    v.description('Reminders set in the profile'),
  ),
})

export type ReminderProfile = v.InferOutput<typeof ReminderProfileSchema>

export const ScannedClinicalDocumentSchema = v.object({
  archived: v.optional(
    v.pipe(
      v.boolean(),
      v.description('`DELETE` operation will set this field to `true`'),
      v.metadata({ readOnly: true }),
    ),
  ),
  date: v.pipe(v.string(), v.description('')),
  description: v.pipe(v.string(), v.description('')),
  doctor: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the doctor who owns the document'),
  ),
  document: v.pipe(
    v.string(),
    v.description(
      "When creating, if you receive response as 201, but this field is `null`, please send a `GET` request with the created object's ID to retrieve the updated file URL",
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  metatags: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Array of tags represented as string. This should be quoted--e.g. `\'["a", "b"]\'`--since this endpoint requires `multipart/form-data` encoding',
      ),
    ),
  ),
  patient: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the patient the document concerns'),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type ScannedClinicalDocument = v.InferOutput<typeof ScannedClinicalDocumentSchema>

export const SoapNoteCustomReportSchema = v.partial(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that the doctor has soft-deleted this template, and will not use it for future appointments',
      ),
      v.metadata({ readOnly: true }),
    ),
    clinical_note_fields: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              allowed_values: v.pipe(
                v.array(v.pipe(v.string(), v.description(''))),
                v.description(''),
              ),
              archived: v.pipe(
                v.boolean(),
                v.description('Indicates that the field has been soft-deleted by the doctor'),
              ),
              clinical_note_template: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              data_type: v.pipe(
                v.string(),
                v.description(
                  'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
                ),
              ),
              name: v.pipe(v.string(), v.description('')),
              required: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates that a note should not be locked unless a value is provided for this field',
                ),
              ),
            }),
          ),
          v.description('Array of field objects'),
        ),
      ),
      v.description('clinical note fields'),
    ),
    doctor: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    is_onpatient: v.pipe(v.boolean(), v.description('')),
    is_persistent: v.pipe(
      v.boolean(),
      v.description('If this is true, this report will be the same across all notes'),
    ),
    name: v.pipe(v.string(), v.description('')),
    order: v.pipe(
      v.partial(
        v.object({
          on_complete_note: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Order of the template on complete notes'),
          ),
          on_ipad: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Order of the template on iPad'),
          ),
        }),
      ),
      v.description('Order of templates'),
    ),
    updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
  }),
)

export type SoapNoteCustomReport = v.InferOutput<typeof SoapNoteCustomReportSchema>

export const SoapNoteLineItemFieldTypeSchema = v.partial(
  v.object({
    allowed_values: v.pipe(
      v.array(v.pipe(v.string(), v.description('Value option'))),
      v.description(
        'Value options the field type relies on if applicable, otherwise it will be an empty array',
      ),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that the field has been soft-deleted by the doctor and will not be used in future notes',
      ),
    ),
    clinical_note_template: v.pipe(
      v.string(),
      v.description('ID of the `/api/clinical_note_templates` object that the field belongs to'),
      v.metadata({ readOnly: true }),
    ),
    comment: v.pipe(v.string(), v.description('Comment')),
    data_type: v.pipe(
      v.string(),
      v.description(
        'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
      ),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.description('')),
    required: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that a note should not be locked unless a value is provided for this field',
      ),
    ),
  }),
)

export type SoapNoteLineItemFieldType = v.InferOutput<typeof SoapNoteLineItemFieldTypeSchema>

export const SoapNoteLineItemFieldValueSchema = v.pipe(
  v.object({
    appointment: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of appointment that the value applies to'),
    ),
    clinical_note_field: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of `/api/clinical_note_field_types` object that indicates type of the value',
      ),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    ),
    updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    value: v.pipe(
      v.string(),
      v.description(
        'Value of the field. Interpretation varies by field type.\n`clinical_note_field.data_type` | Value | Description\n------------------------------- | ----- | -----------\n`"Header"` | string | \n`"SubHeader"` | string |\n`"String"` | string | If field is single/multiple select field, make sure value presents in allowed values set.\n`"TwoStrings"` | string | String is seperated by `"/"`\n`"NullCheckbox"` | string | Can be `"0"`, `"1"`, `"2"`, `"0"`-`Not selected`, `"1"`-`No`, `"2"`-`Yes`\n`"Checkbox"` | string | Can be `"True"`, `"False"`\n',
      ),
    ),
  }),
  v.description('Values entered by doctor when charting a particular appointment'),
)

export type SoapNoteLineItemFieldValue = v.InferOutput<typeof SoapNoteLineItemFieldValueSchema>

export const TaskSchema = v.object({
  archived: v.optional(v.pipe(v.boolean(), v.description(''))),
  assigned_by: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of `/api/users/` who assigned the task'),
      v.metadata({ readOnly: true }),
    ),
  ),
  assignee_group: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Either `assignee_user` or `assignee_group` should be set'),
    ),
  ),
  assignee_user: v.optional(
    v.pipe(v.string(), v.description('Either `assignee_user` or `assignee_group` should be set')),
  ),
  associated_items: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              task: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              type: v.pipe(
                v.picklist([
                  'Patient',
                  'Appointment',
                  'Lab order',
                  'Document',
                  'Message',
                  'Lab document',
                  'Lab result',
                  'Communication',
                ]),
                v.description(
                  'Can be one of `"Appointment"`, `"Patient"`, `"Message"`, `"Document"`, `"Lab order"`',
                ),
              ),
              value: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of the specified type object'),
              ),
            }),
          ),
          v.description(''),
        ),
      ),
      v.description('Associated task items'),
    ),
  ),
  category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  created_by: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of `/api/users` who created the task'),
      v.metadata({ readOnly: true }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.partial(v.object({ time: v.pipe(v.string(), v.description('Due date time')) })),
      v.description('When the task is due'),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  notes: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              archived: v.pipe(v.boolean(), v.description('')),
              created_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              created_by: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(''),
                v.metadata({ readOnly: true }),
              ),
              task: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of `/api/tasks`')),
              text: v.pipe(v.string(), v.description('')),
              updated_at: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
            }),
          ),
          v.description('Task note object'),
        ),
      ),
      v.description('Additional notes of the task'),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.picklist(['10', '20', '30', '40']),
      v.description('Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)'),
    ),
  ),
  status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  title: v.pipe(v.string(), v.description('')),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskCategorySchema = v.object({
  archived: v.optional(v.pipe(v.boolean(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  is_global: v.optional(
    v.pipe(
      v.string(),
      v.description('Indicates that the category is a system wide (pre-defined) category'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.description('')),
  practice_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type TaskCategory = v.InferOutput<typeof TaskCategorySchema>

export const TaskNoteSchema = v.object({
  archived: v.optional(v.pipe(v.boolean(), v.description('If the task note is archived or not'))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  created_by: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of the `/api/users` who created the note'),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  task: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of task this note is related with'),
  ),
  text: v.pipe(v.string(), v.description('Content of the task note')),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type TaskNote = v.InferOutput<typeof TaskNoteSchema>

export const TaskStatusSchema = v.object({
  archived: v.optional(v.pipe(v.boolean(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('')),
  practice_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
  status_category: v.optional(
    v.pipe(
      v.picklist(['O', 'P', 'H', 'C']),
      v.description(
        'Can be one of the following `O`(open), `P`(In progress), `H`(On hold), `C`(Complete), default to `O`(Open)',
      ),
    ),
  ),
  task_category: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of `/api/task_categories`')),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const TaskTemplateSchema = v.object({
  archived: v.optional(v.pipe(v.boolean(), v.description(''))),
  created_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  default_assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  default_assignee_user: v.optional(v.pipe(v.string(), v.description(''))),
  default_category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  default_due_date_offset: v.optional(
    v.pipe(
      v.string(),
      v.description('Offset due date, format should follow `"[DD] [HH:[MM:]]ss[.uuuuuu]"`'),
    ),
  ),
  default_note: v.optional(v.pipe(v.string(), v.description(''))),
  default_priority: v.optional(
    v.pipe(
      v.picklist(['10', '20', '30', '40']),
      v.description('Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)'),
    ),
  ),
  default_status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
  default_title: v.optional(v.pipe(v.string(), v.description(''))),
  id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('')),
  practice_group: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  updated_at: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
})

export type TaskTemplate = v.InferOutput<typeof TaskTemplateSchema>

export const UserProfileSchema = v.partial(
  v.object({
    doctor: v.pipe(
      v.string(),
      v.description(
        "For staff members, this is their primary physician's ID. For doctors, it is their own ID.",
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    is_doctor: v.pipe(
      v.string(),
      v.description('Mutually exclusive with `is_staff`'),
      v.metadata({ readOnly: true }),
    ),
    is_staff: v.pipe(
      v.string(),
      v.description('Mutually exclusive with `is_doctor`'),
      v.metadata({ readOnly: true }),
    ),
    permissions: v.pipe(
      v.string(),
      v.description('Permissions the user has.'),
      v.metadata({ readOnly: true }),
    ),
    practice_group: v.pipe(
      v.string(),
      v.description(
        'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
      ),
      v.metadata({ readOnly: true }),
    ),
    username: v.pipe(v.string(), v.description('')),
  }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserProfilesGroupSchema = v.partial(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Group is archived or not'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(v.string(), v.description('')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description(''), v.metadata({ readOnly: true })),
    members: v.pipe(
      v.array(v.pipe(v.string(), v.description('ID of `/api/users`'))),
      v.description('Users in this user group.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    practice_group: v.pipe(
      v.string(),
      v.description('Practice group this user group belongs to'),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(v.string(), v.description('')),
  }),
)

export type UserProfilesGroup = v.InferOutput<typeof UserProfilesGroupSchema>

export const DrchronoOauth2SecurityScheme = {
  description: '',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://drchrono.com/o/authorize/',
      scopes: {
        'billing:patient-payment:read': 'View patient payment information',
        'billing:patient-payment:write': 'Modify patient payment information',
        'billing:read': 'View billing information.',
        'billing:write': 'Modify billing information.',
        'calendar:read': 'View your appointments.',
        'calendar:write': 'Schedule appointments and modify the data associated with them.',
        'clinical:read':
          'View clinical information, such as vitals, clinical notes, medications and diagnoses.',
        'clinical:write':
          'Create and modify clinical information, such as vitals, clinical notes, medications and diagnoses.',
        'labs:read': 'View patient lab orders and results.',
        'labs:write': 'Create and modify patient lab orders and results.',
        'messages:read': 'View messages in your message center.',
        'messages:write': 'Create and modify messages in your message center.',
        'patients:read': 'View detailed patient information.',
        'patients:summary:read':
          "View summary information about your patients. This includes patients' name, chart_id, age, and gender.",
        'patients:summary:write':
          'Create new patients and set their name, chart_id, age, and gender.',
        'patients:write': 'Create patients and modify detailed patient information.',
        'settings:read': 'View resources that requires Settings permission, such as custom fields.',
        'settings:write':
          'Create resources that requires Settings permission, such as custom fields.',
        'tasks:read': 'View tasks in your tasks center',
        'tasks:write': 'Create and modify tasks in your tasks center',
        'user:read': 'View your basic information.',
        'user:write': 'Edit select account information, such as creating new exam rooms.',
      },
      tokenUrl: 'https://drchrono.com/o/token/',
    },
  },
  type: 'oauth2',
}

export const getApiAllergiesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientAllergySchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiAllergiesHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientAllergySchema,
})

export const getApiAllergiesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientAllergySchema,
})

export const putApiAllergiesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiAllergiesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiAmendmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientAmendmentSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiAmendmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientAmendmentSchema,
})

export const getApiAmendmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientAmendmentSchema,
})

export const putApiAmendmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiAmendmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiAmendmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiAppointmentProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(AppointmentProfileSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiAppointmentProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: AppointmentProfileSchema,
})

export const getApiAppointmentProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: AppointmentProfileSchema,
})

export const putApiAppointmentProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiAppointmentProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiAppointmentProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiAppointmentTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      profile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(AppointmentTemplateSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiAppointmentTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      profile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: AppointmentTemplateSchema,
})

export const getApiAppointmentTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      profile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: AppointmentTemplateSchema,
})

export const putApiAppointmentTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      profile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiAppointmentTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      profile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiAppointmentTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      profile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiAppointmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      status: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(AppointmentSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiAppointmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: AppointmentSchema,
})

export const getApiAppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: AppointmentSchema,
})

export const putApiAppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const deleteApiAppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiAppointmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiBillingProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(BillingProfileSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiBillingProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: BillingProfileSchema,
})

export const getApiCarePlansHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      plan_type: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CarePlanSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiCarePlansIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      plan_type: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CarePlanSchema,
})

export const getApiCareTeamMembersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CareTeamMemberSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiCareTeamMembersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CareTeamMemberSchema,
})

export const getApiClaimBillingNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(ClaimBillingNotesSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiClaimBillingNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ClaimBillingNotesSchema,
})

export const getApiClaimBillingNotesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ClaimBillingNotesSchema,
})

export const getApiClinicalNoteFieldTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(SoapNoteLineItemFieldTypeSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiClinicalNoteFieldTypesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: SoapNoteLineItemFieldTypeSchema,
})

export const getApiClinicalNoteFieldValuesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      clinical_note_field: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(SoapNoteLineItemFieldValueSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiClinicalNoteFieldValuesHandler = defineHandler({
  query: v.partial(
    v.object({
      clinical_note_field: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: SoapNoteLineItemFieldValueSchema,
})

export const getApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      clinical_note_field: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: SoapNoteLineItemFieldValueSchema,
})

export const putApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      clinical_note_field: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      clinical_note_field: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      clinical_note_template: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiClinicalNoteTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(SoapNoteCustomReportSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiClinicalNoteTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: SoapNoteCustomReportSchema,
})

export const getApiClinicalNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(ClinicalNoteSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiClinicalNotesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      date_range: v.pipe(v.string(), v.description('')),
      date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: ClinicalNoteSchema,
})

export const getApiCommLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PhoneCallLogSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiCommLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PhoneCallLogSchema,
})

export const getApiCommLogsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PhoneCallLogSchema,
})

export const putApiCommLogsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiCommLogsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiConsentFormsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(ConsentFormSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiConsentFormsHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ConsentFormSchema,
})

export const getApiConsentFormsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ConsentFormSchema,
})

export const putApiConsentFormsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiConsentFormsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const postApiConsentFormsIdApplyToAppointmentHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const postApiConsentFormsIdUnapplyFromAppointmentHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiCustomAppointmentFieldsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CustomAppointmentFieldTypeSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiCustomAppointmentFieldsHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CustomAppointmentFieldTypeSchema,
})

export const getApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CustomAppointmentFieldTypeSchema,
})

export const putApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiCustomDemographicsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CustomPatientFieldTypeSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiCustomDemographicsHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CustomPatientFieldTypeSchema,
})

export const getApiCustomDemographicsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CustomPatientFieldTypeSchema,
})

export const putApiCustomDemographicsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiCustomDemographicsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiCustomInsurancePlanNamesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CustomInsurancePlanNameSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiCustomInsurancePlanNamesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CustomInsurancePlanNameSchema,
})

export const getApiCustomVitalsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CustomVitalTypeSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiCustomVitalsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CustomVitalTypeSchema,
})

export const getApiDoctorsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(DoctorSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiDoctorsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: DoctorSchema,
})

export const getApiDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(ScannedClinicalDocumentSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ScannedClinicalDocumentSchema,
})

export const getApiDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ScannedClinicalDocumentSchema,
})

export const putApiDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiEligibilityChecksHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      appointment_date: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      query_date_range: v.pipe(v.string(), v.description('')),
      appointment_date_range: v.pipe(v.string(), v.description('')),
      query_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CoverageSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiEligibilityChecksIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      appointment_date: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      query_date_range: v.pipe(v.string(), v.description('')),
      appointment_date_range: v.pipe(v.string(), v.description('')),
      query_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CoverageSchema,
})

export const getApiEobsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(EOBObjectSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiEobsHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: EOBObjectSchema,
})

export const getApiEobsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: EOBObjectSchema,
})

export const getApiFeeSchedulesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      code: v.pipe(v.string(), v.description('')),
      code_type: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      payer_id: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(DoctorFeeScheduleSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiFeeSchedulesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('')),
      code_type: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      payer_id: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: DoctorFeeScheduleSchema,
})

export const getApiImplantableDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      mu_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      mu_date_range: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(ImplantableDeviceSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiImplantableDevicesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      mu_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      mu_date_range: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ImplantableDeviceSchema,
})

export const getApiInsurancesHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.pipe(v.string(), v.description('The pagination cursor value.'))),
    page_size: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
    ),
    payer_type: v.pipe(v.string(), v.description('')),
    term: v.optional(v.pipe(v.string(), v.description(''))),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(InsuranceSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiInsurancesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.object({
    payer_type: v.pipe(v.string(), v.description('')),
    term: v.optional(v.pipe(v.string(), v.description(''))),
  }),
  response: InsuranceSchema,
})

export const getApiInventoryCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(InventoryCategorySchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiInventoryCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: InventoryCategorySchema,
})

export const getApiInventoryVaccinesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      status: v.pipe(v.string(), v.description('')),
      cvx_code: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(InventoryVaccineSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiInventoryVaccinesHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      cvx_code: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: InventoryVaccineSchema,
})

export const getApiInventoryVaccinesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('')),
      cvx_code: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: InventoryVaccineSchema,
})

export const getApiLabDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LabOrderDocumentSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiLabDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabOrderDocumentSchema,
})

export const getApiLabDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabOrderDocumentSchema,
})

export const putApiLabDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiLabDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiLabDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiLabOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LabOrderSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiLabOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabOrderSchema,
})

export const getApiLabOrdersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabOrderSchema,
})

export const putApiLabOrdersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiLabOrdersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiLabOrdersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiLabOrdersSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LabOrderSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiLabOrdersSummaryIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabOrderSchema,
})

export const getApiLabResultsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LabResultSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiLabResultsHandler = defineHandler({
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabResultSchema,
})

export const getApiLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabResultSchema,
})

export const putApiLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiLabTestsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LabTestSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiLabTestsHandler = defineHandler({
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabTestSchema,
})

export const getApiLabTestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LabTestSchema,
})

export const putApiLabTestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiLabTestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiLabTestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      order: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiLineItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      posted_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(BillingLineItemSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiLineItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      posted_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: BillingLineItemSchema,
})

export const getApiLineItemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      posted_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: BillingLineItemSchema,
})

export const putApiLineItemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      posted_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const deleteApiLineItemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      posted_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiLineItemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      posted_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiMedicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientDrugSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiMedicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientDrugSchema,
})

export const getApiMedicationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientDrugSchema,
})

export const putApiMedicationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiMedicationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiMedicationsIdAppendToPharmacyNoteHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      responsible_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      updated_since: v.pipe(v.string(), v.description('')),
      received_since: v.pipe(v.string(), v.description('')),
      owner: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      type: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(DoctorMessageSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      responsible_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      updated_since: v.pipe(v.string(), v.description('')),
      received_since: v.pipe(v.string(), v.description('')),
      owner: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      type: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: DoctorMessageSchema,
})

export const getApiMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      responsible_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      updated_since: v.pipe(v.string(), v.description('')),
      received_since: v.pipe(v.string(), v.description('')),
      owner: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      type: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: DoctorMessageSchema,
})

export const putApiMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      responsible_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      updated_since: v.pipe(v.string(), v.description('')),
      received_since: v.pipe(v.string(), v.description('')),
      owner: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      type: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const deleteApiMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      responsible_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      updated_since: v.pipe(v.string(), v.description('')),
      received_since: v.pipe(v.string(), v.description('')),
      owner: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      type: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      responsible_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      updated_since: v.pipe(v.string(), v.description('')),
      received_since: v.pipe(v.string(), v.description('')),
      owner: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      type: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiOfficesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(OfficeSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiOfficesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: OfficeSchema,
})

export const putApiOfficesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiOfficesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const postApiOfficesIdAddExamRoomHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: OfficeSchema,
})

export const getApiPatientCommunicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientCommunicationSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientCommunicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientCommunicationSchema,
})

export const getApiPatientCommunicationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientCommunicationSchema,
})

export const putApiPatientCommunicationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientCommunicationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientFlagTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientFlagTypeSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientFlagTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientFlagTypeSchema,
})

export const getApiPatientFlagTypesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientFlagTypeSchema,
})

export const putApiPatientFlagTypesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientFlagTypesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientInterventionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientInterventionSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientInterventionsHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientInterventionSchema,
})

export const getApiPatientInterventionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientInterventionSchema,
})

export const putApiPatientInterventionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientInterventionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientLabResultsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      ordering_doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientLabResultSetSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientLabResultsHandler = defineHandler({
  query: v.partial(
    v.object({
      ordering_doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientLabResultSetSchema,
})

export const getApiPatientLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      ordering_doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientLabResultSetSchema,
})

export const putApiPatientLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      ordering_doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiPatientLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      ordering_doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientLabResultsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      ordering_doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientMessageSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientMessageSchema,
})

export const getApiPatientMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientMessageSchema,
})

export const putApiPatientMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientPaymentLogHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CashPaymentLogSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiPatientPaymentLogIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      office: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CashPaymentLogSchema,
})

export const getApiPatientPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(CashPaymentSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CashPaymentSchema,
})

export const getApiPatientPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: CashPaymentSchema,
})

export const getApiPatientPhysicalExamsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientPhysicalExamSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientPhysicalExamsHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientPhysicalExamSchema,
})

export const getApiPatientPhysicalExamsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientPhysicalExamSchema,
})

export const putApiPatientPhysicalExamsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientPhysicalExamsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientRiskAssessmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientRiskAssessmentSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientRiskAssessmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientRiskAssessmentSchema,
})

export const getApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientRiskAssessmentSchema,
})

export const putApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientVaccineRecordsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      cvx_code: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientVaccineRecordSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientVaccineRecordsHandler = defineHandler({
  query: v.partial(
    v.object({
      cvx_code: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientVaccineRecordSchema,
})

export const getApiPatientVaccineRecordsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      cvx_code: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientVaccineRecordSchema,
})

export const putApiPatientVaccineRecordsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      cvx_code: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiPatientVaccineRecordsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      cvx_code: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiPatientsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientsHandler = defineHandler({
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: PatientSchema,
})

export const getApiPatientsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: PatientSchema,
})

export const putApiPatientsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const deleteApiPatientsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiPatientsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiPatientsIdCcdaHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: PatientSchema,
})

export const postApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: PatientSchema,
})

export const deleteApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiPatientsIdQrda1Handler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      preferred_language: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
      race: v.pipe(v.string(), v.description('')),
      chart_id: v.pipe(v.string(), v.description('')),
      email: v.pipe(v.string(), v.description('')),
      ethnicity: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiPatientsSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiPatientsSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: PatientSchema,
})

export const getApiPatientsSummaryIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: PatientSchema,
})

export const putApiPatientsSummaryIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const deleteApiPatientsSummaryIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiPatientsSummaryIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('')),
      last_name: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      gender: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      date_of_birth: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiPrescriptionMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      parent_message: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PrescriptionMessageSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiPrescriptionMessagesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      parent_message: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PrescriptionMessageSchema,
})

export const getApiProblemsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(PatientProblemSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiProblemsHandler = defineHandler({
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientProblemSchema,
})

export const getApiProblemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: PatientProblemSchema,
})

export const putApiProblemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiProblemsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiProceduresHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      mu_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      mu_date_range: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(BillingLineItemSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiProceduresIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      mu_date: v.pipe(v.string(), v.description('')),
      patient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      mu_date_range: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      service_date: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: BillingLineItemSchema,
})

export const getApiReminderProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(ReminderProfileSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiReminderProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ReminderProfileSchema,
})

export const getApiReminderProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: ReminderProfileSchema,
})

export const putApiReminderProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const deleteApiReminderProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiReminderProfilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiSublabsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LabVendorLocationSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiSublabsHandler = defineHandler({ response: LabVendorLocationSchema })

export const getApiSublabsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          description: 'A unique integer value identifying this lab vendor location.',
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('A unique integer value identifying this lab vendor location.'),
    ),
  }),
  response: LabVendorLocationSchema,
})

export const putApiSublabsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          description: 'A unique integer value identifying this lab vendor location.',
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('A unique integer value identifying this lab vendor location.'),
    ),
  }),
})

export const deleteApiSublabsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          description: 'A unique integer value identifying this lab vendor location.',
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('A unique integer value identifying this lab vendor location.'),
    ),
  }),
})

export const patchApiSublabsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          description: 'A unique integer value identifying this lab vendor location.',
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('A unique integer value identifying this lab vendor location.'),
    ),
  }),
})

export const getApiTaskCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(TaskCategorySchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiTaskCategoriesHandler = defineHandler({
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
  response: TaskCategorySchema,
})

export const getApiTaskCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
  response: TaskCategorySchema,
})

export const putApiTaskCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
})

export const patchApiTaskCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
})

export const getApiTaskNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      task: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(TaskNoteSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiTaskNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      task: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: TaskNoteSchema,
})

export const getApiTaskNotesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      task: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: TaskNoteSchema,
})

export const putApiTaskNotesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      task: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiTaskNotesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      task: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiTaskStatusesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      since: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(TaskStatusSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiTaskStatusesHandler = defineHandler({
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
  response: TaskStatusSchema,
})

export const getApiTaskStatusesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
  response: TaskStatusSchema,
})

export const putApiTaskStatusesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
})

export const patchApiTaskStatusesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })),
})

export const getApiTaskTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(TaskTemplateSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiTaskTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: TaskTemplateSchema,
})

export const getApiTaskTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: TaskTemplateSchema,
})

export const putApiTaskTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const patchApiTaskTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
})

export const getApiTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_date: v.pipe(v.string(), v.description('')),
      due_at_unknown: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      due_at_since: v.pipe(v.string(), v.description('')),
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_range: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(TaskSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const postApiTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_date: v.pipe(v.string(), v.description('')),
      due_at_unknown: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      due_at_since: v.pipe(v.string(), v.description('')),
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_range: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: TaskSchema,
})

export const getApiTasksIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_date: v.pipe(v.string(), v.description('')),
      due_at_unknown: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      due_at_since: v.pipe(v.string(), v.description('')),
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_range: v.pipe(v.string(), v.description('')),
    }),
  ),
  response: TaskSchema,
})

export const putApiTasksIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_date: v.pipe(v.string(), v.description('')),
      due_at_unknown: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      due_at_since: v.pipe(v.string(), v.description('')),
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_range: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const patchApiTasksIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      status: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_date: v.pipe(v.string(), v.description('')),
      due_at_unknown: v.pipe(v.string(), v.description('')),
      since: v.pipe(v.string(), v.description('')),
      due_at_since: v.pipe(v.string(), v.description('')),
      assignee_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      assignee_group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      due_at_range: v.pipe(v.string(), v.description('')),
    }),
  ),
})

export const getApiTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      line_item: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      posted_date: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(LineItemTransactionSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      line_item: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      posted_date: v.pipe(v.string(), v.description('')),
      appointment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
      since: v.pipe(v.string(), v.description('')),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: LineItemTransactionSchema,
})

export const getApiUserGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(UserProfilesGroupSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiUserGroupsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: UserProfilesGroupSchema,
})

export const getApiUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
      page_size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of results to return per page.'),
      ),
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(UserProfileSchema), v.description('result data')),
        next: v.pipe(v.string(), v.description('Next Paginated page')),
        previous: v.pipe(v.string(), v.description('Previous paginated page')),
      }),
    ),
    v.description('Paginated Result'),
  ),
})

export const getApiUsersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('')) }),
  query: v.partial(
    v.object({
      doctor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', description: '' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(''),
      ),
    }),
  ),
  response: UserProfileSchema,
})
