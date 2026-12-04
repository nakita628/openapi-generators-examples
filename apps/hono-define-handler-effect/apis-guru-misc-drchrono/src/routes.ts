import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AppointmentSchema = Schema.Struct({
  allow_overlapping: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Bypass overlap check.' }),
  ),
  appt_is_break: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  base_recurring_appointment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of base appointment of a recurrign series',
      readOnly: true,
    }),
  ),
  billing_notes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        appointment: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        created_by: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the billing note',
            readOnly: true,
          }),
        ),
        text: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the note' })),
      }).annotate({ description: 'Structure of a billing note' }),
    ).annotate({
      description:
        'Billing notes of the appointment. For writing, check `/api/claim_billing_notes`',
      readOnly: true,
    }),
  ),
  billing_provider: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  billing_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Should be one of `Auto Accident Claim`, `Balance Due`, `Bill Insurance`, `Bill Secondary Insurance`, `Durable Medical Equipment Claim`, `Internal Review`, `Paid In Full`, `Settled`, `Worker's Comp Claim` or one of the custom billing status",
    }),
  ),
  clinical_note: Schema.optionalKey(
    Schema.Struct({
      locked: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
      pdf: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      updated_at: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({ description: 'Associated clinical note object' }),
  ),
  cloned_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the original appointment which this appointment cloned from. Will be null if the appointment is not cloned.',
    }),
  ),
  color: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  custom_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        field_type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        field_value: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      }).annotate({ description: '' }),
    ).annotate({ description: 'Custom appointment fields' }),
  ),
  custom_vitals: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        value: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        vital_type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
      }).annotate({ description: '' }),
    ).annotate({ description: 'Custom vitals associated with this appointment.' }),
  ),
  deleted_flag: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the appointmetn is deleted.', readOnly: true }),
  ),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: 'Doctor ID' }),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Length of the appointment in minutes. Optional if `profile` is provided.',
    }),
  ),
  exam_room: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Index of the exam room that this appointment occurs in. See `/api/offices`',
  }),
  extended_updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The most recent update time among appointment itself, its vitals and its custom vitals',
      readOnly: true,
    }),
  ),
  first_billed_date: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  icd10_codes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: '' })).annotate({ description: '' }),
  ),
  icd9_codes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: '' })).annotate({ description: '' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier. Usually numeric, but not always',
      readOnly: true,
    }),
  ),
  ins1_status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Billing status of primary insurer', readOnly: true }),
  ),
  ins2_status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Billing status of secondary insurer', readOnly: true }),
  ),
  is_virtual_base: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  is_walk_in: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the appointment is a walk-in appointment' }),
  ),
  last_billed_date: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  notes: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  office: Schema.Number.check(Schema.isInt()).annotate({ description: 'Office ID' }),
  patient: Schema.Number.check(Schema.isInt()).annotate({
    description: "ID of this appointment's patient. Breaks have a null patient field.",
  }),
  primary_insurance_id_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  primary_insurer_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  primary_insurer_payer_id: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  profile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of an `/api/appointment_profiles` instance. The profile sets default values for `color`, `duration`, and `reason` on creation, which can be overriden by setting these values explicitly.',
    }),
  ),
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'Default to `""`' })),
  recurring_appointment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the appointment is a recurring appointment or not',
      readOnly: true,
    }),
  ),
  reminder_profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Write-only. ID of an `/api/reminder_profiles` instance. Set this to apply a reminder profile to the appointment. Cannot be applied to an appointment with reminders.',
    }),
  ),
  reminders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        scheduled_time: Schema.optionalKey(
          Schema.String.annotate({ description: '', readOnly: true }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['email', 'sms', 'phone', 'auto_call']).annotate({ description: '' }),
        ),
      }).annotate({ description: '' }),
    ).annotate({ description: 'Scheduled reminders of the appointment', readOnly: true }),
  ),
  scheduled_time: Schema.String.annotate({ description: 'The starting time of the appointment' }),
  secondary_insurance_id_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  secondary_insurer_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  secondary_insurer_payer_id: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'One of ``, `Arrived`, `Checked In`, `In Room`, `Cancelled`, `Complete`, `Confirmed`, `In Session`, `No Show`, `Not Confirmed`, or `Rescheduled`. Or one of the custom statuses.',
    }),
  ),
  status_transitions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        appointment: Schema.optionalKey(
          Schema.String.annotate({ description: '', readOnly: true }),
        ),
        datetime: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        from_status: Schema.optionalKey(
          Schema.String.annotate({ description: '', readOnly: true }),
        ),
        to_status: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      }).annotate({ description: '' }),
    ).annotate({ description: '', readOnly: true }),
  ),
  supervising_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Supervising provider of appointment if set.',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  vitals: Schema.optionalKey(
    Schema.Struct({
      blood_pressure_1: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
      ),
      blood_pressure_2: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
      ),
      bmi: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      head_circumference: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
      head_circumference_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      height: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
      height_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      oxygen_saturation: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
      pain: Schema.optionalKey(Schema.String.annotate({ description: '1-10 pain scale.' })),
      pulse: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Beats per minute.' }),
      ),
      respiratory_rate: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Breathes per minute.' }),
      ),
      smoking_status: Schema.optionalKey(
        Schema.Literals([
          'blank',
          '449868002',
          '428041000124106',
          '8517006',
          '266919005',
          '77176002',
          '266927001',
          '428071000124103',
          '428061000124105',
        ]).annotate({ description: '' }),
      ),
      temperature: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
      temperature_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      weight: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
      weight_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({ description: 'Clinical vitals associated with the appointment' }),
  ),
})

export type Appointment = Schema.Schema.Type<typeof AppointmentSchema>

export const AppointmentProfileSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the object has been soft-deleted and should not be used',
      readOnly: true,
    }),
  ),
  color: Schema.String.annotate({ description: '' }),
  doctor: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Length of an appointment in minutes',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: '' }),
  online_scheduling: Schema.Boolean.annotate({
    description: 'Whether this profile should be available for online scheduling',
  }),
  reason: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  sort_order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Override the usual ordering ordering of appointments in the patient's appointments page. Lower values are shown at the top",
    }),
  ),
}).annotate({
  description:
    'Appointment profiles are for common kinds of appointments a doctor might have, such as "physical exam", which have a standard duration and should show up as the same color on the calendar.',
})

export type AppointmentProfile = Schema.Schema.Type<typeof AppointmentProfileSchema>

export const AppointmentTemplateSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicats that the object has been soft-deleted and should not be used',
      readOnly: true,
    }),
  ),
  date_end: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  date_start: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Length of an appointment in minutes',
    }),
  ),
  exam_room: Schema.Number.check(Schema.isInt()).annotate({
    description: '**1-based** index for the exam room',
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  office: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  open_slots: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        end: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        start: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      }).annotate({ description: '' }),
    ).annotate({
      description:
        'Array of time intervals during which the template is available. Only computed if the available and verbose query parameters are passed. Note that only slots long enough to fit an appointment with the corresponding profile are included.',
    }),
  ),
  profile: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the appointment profile to default to',
  }),
  scheduled_time: Schema.String.annotate({ description: '' }),
  week_days: Schema.Array(
    Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  ).annotate({
    description: 'Array of integers that indicate week days (`0` = Monday, ..., `6` = Sunday)',
  }),
}).annotate({
  description:
    'Appointment templates are blocks of time during which a doctor usually sees appointments with the same profile. These may have a longer duration then the corresponding profile, in which case they may allow multiple appointments to be booked during that period.',
})

export type AppointmentTemplate = Schema.Schema.Type<typeof AppointmentTemplateSchema>

export const BillingLineItemSchema = Schema.Struct({
  adjustment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Adjustment from total billed', readOnly: true }),
  ),
  allowed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount allowed by insurance', readOnly: true }),
  ),
  appointment: Schema.Number.check(Schema.isInt()).annotate({ description: 'Appointment ID' }),
  balance_ins: Schema.optionalKey(Schema.Number.annotate({ description: 'Insurance balance' })),
  balance_pt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Patient balance', readOnly: true }),
  ),
  balance_total: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total balance', readOnly: true }),
  ),
  billed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total billed', readOnly: true }),
  ),
  billing_status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'One of `""`, `"Incomplete Information"`, `"In Process Emdeon"`, `"In Process iHCFA"`, `"In Process Gateway"`, `"Rejected Emdeon"`, `"Rejected iHCFA"`, `"Rejected Gateway"`, `"In Process Payer"`, `"Payer Acknowledged"`, `"Rejected Payer"`, `"Paid in Full"`,  `"Partially Paid"`,  `"Coordination of Benefits"`,  `"ERA Received"`,  `"ERA Denied"`',
      readOnly: true,
    }),
  ),
  code: Schema.String.annotate({ description: '' }),
  denied_flag: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  description: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  diagnosis_pointers: Schema.Array(
    Schema.String.annotate({ description: 'String representation of an integer or ICD code' }),
  ).annotate({ description: 'List of 4 diagnosis pointers' }),
  doctor: Schema.optionalKey(Schema.String.annotate({ description: 'Doctor ID', readOnly: true })),
  expected_reimbursement: Schema.optionalKey(
    Schema.Number.annotate({ description: '', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  ins1_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Amount paid by patient's primary insurer",
      readOnly: true,
    }),
  ),
  ins2_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Amount paid by patient's secondary insurer",
      readOnly: true,
    }),
  ),
  ins3_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Amount paid by patinet's tertiary insurer",
      readOnly: true,
    }),
  ),
  ins_total: Schema.optionalKey(
    Schema.String.annotate({
      description: "Total amount paid by patient's insurers",
      readOnly: true,
    }),
  ),
  insurance_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This corresponds to the "Status/Adj Type" from billing detail screen',
      readOnly: true,
    }),
  ),
  modifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'String representation of modifier' }),
    ).annotate({ description: 'List of 4 code modifiers' }),
  ),
  paid_total: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total amount paid', readOnly: true }),
  ),
  patient: Schema.optionalKey(
    Schema.String.annotate({ description: 'Patient ID', readOnly: true }),
  ),
  posted_date: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price of procedure' })),
  procedure_type: Schema.Literals(['C', 'H', 'U', 'S']).annotate({
    description:
      'One of `"CPT(C)"`, `"HCPCS(H)"`, `"Custom(U)"`, use 1 character identifier when using `POST`',
  }),
  pt_paid: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount paid by patient' })),
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  service_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the service was rendered',
      readOnly: true,
    }),
  ),
  units: Schema.optionalKey(Schema.String.annotate({ description: 'Default to "UN"' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type BillingLineItem = Schema.Schema.Type<typeof BillingLineItemSchema>

export const BillingProfileSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  cpt_codes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        diagnosis_pointers_icd10: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: '' })).annotate({
            description: 'ICD10 codes represented in strings',
          }),
        ),
        diagnosis_pointers_icd9: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: '' })).annotate({
            description: 'ICD9 codes represented in strings',
          }),
        ),
        modifiers: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: '' })).annotate({
            description: 'Modifiers represented in strings',
          }),
        ),
        ndc_code: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ndc_package_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              quantity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              units: Schema.optionalKey(
                Schema.Literals(['F2', 'GR', 'ME', 'ML', 'UN']).annotate({
                  description:
                    'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
                }),
              ),
            }).annotate({ description: 'NDC code object' }),
          ).annotate({ description: 'Array of NDC Code objects' }),
        ),
        price: Schema.optionalKey(
          Schema.String.annotate({ description: 'This field is represented in string format' }),
        ),
        quantity: Schema.optionalKey(
          Schema.String.annotate({ description: 'This field is represented in string format' }),
        ),
      }).annotate({ description: 'CPT Code object' }),
    ).annotate({ description: 'Array of CPT Code objects', readOnly: true }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  custom_procedure_codes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        price: Schema.optionalKey(
          Schema.String.annotate({ description: 'This field is represented in string format' }),
        ),
        quantity: Schema.optionalKey(
          Schema.String.annotate({ description: 'This field is represented in string format' }),
        ),
      }).annotate({ description: 'Custom procedure code object' }),
    ).annotate({ description: 'Array of custom procedure code objects', readOnly: true }),
  ),
  doctor: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  hcpcs_codes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        diagnosis_pointers_icd10: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'ICD Code in string format' }),
          ).annotate({ description: 'ICD10 codes represented in array of strings' }),
        ),
        diagnosis_pointers_icd9: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'ICD9 Code in string format' }),
          ).annotate({ description: 'ICD9 codes represented in array of strings' }),
        ),
        modifiers: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'Modifier in string format' }),
          ).annotate({ description: 'Modifiers represented in array of strings' }),
        ),
        ndc_code: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ndc_package_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              quantity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              units: Schema.optionalKey(
                Schema.Literals(['F2', 'GR', 'ME', 'ML', 'UN']).annotate({
                  description:
                    'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
                }),
              ),
            }).annotate({ description: 'NDC code object' }),
          ).annotate({ description: 'Array of NDC Code objects' }),
        ),
        price: Schema.optionalKey(
          Schema.String.annotate({ description: 'This field is represented in string format' }),
        ),
        quantity: Schema.optionalKey(
          Schema.String.annotate({ description: 'This field is represented in string format' }),
        ),
      }).annotate({ description: 'HCPCS code object' }),
    ).annotate({ description: 'Array of HCPCS Code objects', readOnly: true }),
  ),
  icd10_codes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'ICD10 Code in string format' })).annotate({
      description: 'ICD10 Codes represented in string format',
      readOnly: true,
    }),
  ),
  icd9_codes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'ICD9 Code in string format' })).annotate({
      description: 'ICD9 Codes represented in string format',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type BillingProfile = Schema.Schema.Type<typeof BillingProfileSchema>

export const CarePlanSchema = Schema.Struct({
  appointment: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  code: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  code_system: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  description: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  instructions: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  patient: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  plan_type: Schema.optionalKey(
    Schema.Literals(['1', '2', '3', '4', '5', '6']).annotate({
      description:
        'Can be one of the following: `1`(Goal), `2`(Patient education), `3`(Patient decision aid), `4`(Patient clinical instruction), `5`(Referral to other doctor), `6`(Health concerns)',
      readOnly: true,
    }),
  ),
  scheduled_date: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  title: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type CarePlan = Schema.Schema.Type<typeof CarePlanSchema>

export const CareTeamMemberSchema = Schema.Struct({
  appointment: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  patient: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  user: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type CareTeamMember = Schema.Schema.Type<typeof CareTeamMemberSchema>

export const CashPaymentSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of cash for this payment, cannot be zero' }),
  ),
  appointment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If this is absent, the apponitment will be inferred from line item',
    }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_by: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  line_item: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  notes: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  payment_method: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
    }),
  ),
  payment_transaction_type: Schema.optionalKey(
    Schema.Literals(['', 'REF', 'COR', 'COPAY', 'COINSR', 'OTHR']).annotate({
      description:
        '`"" for Credit, "REF" for Refund, "COR" for Correction, "COPAY" for Copay, "COINSR" for Coinsurance, "OTHR" for Other`',
    }),
  ),
  posted_date: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  received_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  trace_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type CashPayment = Schema.Schema.Type<typeof CashPaymentSchema>

export const CashPaymentLogSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['C', 'U', 'D', 'F', 'A']).annotate({
      description: '`C`(Create), `U`(Update), `D`(Delete), `F`(Fill), `A`(Autofill)',
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  appointment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of appointment associated with the payment',
      readOnly: true,
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of user who created the payment', readOnly: true }),
  ),
  doctor: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  patient: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  payment_method: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
    }),
  ),
  source: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type CashPaymentLog = Schema.Schema.Type<typeof CashPaymentLogSchema>

export const ClaimBillingNotesSchema = Schema.Struct({
  appointment: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of `/users` when created the note', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type ClaimBillingNotes = Schema.Schema.Type<typeof ClaimBillingNotesSchema>

export const ClinicalNoteSchema = Schema.Struct({
  appointment: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  clinical_note_sections: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        clinical_note_template: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        values: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              clinical_note_field: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              ),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              ),
              value: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            }).annotate({ description: '' }),
          ).annotate({ description: '' }),
        ),
      }).annotate({ description: '' }),
    ).annotate({ description: '' }),
  ),
  patient: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type ClinicalNote = Schema.Schema.Type<typeof ClinicalNoteSchema>

export const ConsentFormSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  assign_by_default: Schema.Boolean.annotate({
    description: 'If true, consent form will always be automatically assigned to appointments',
  }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  is_mandatory: Schema.Boolean.annotate({
    description: 'If true, consent form must be signed prior to appointment check in',
  }),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The order of consent forms that will show in management screen',
      readOnly: true,
    }),
  ),
  title: Schema.String.annotate({ description: '' }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  uri: Schema.String.annotate({
    description: 'Files are passed using `multipart/form-data` encoding, but returned as URLs.',
  }),
})

export type ConsentForm = Schema.Schema.Type<typeof ConsentFormSchema>

export const CoverageSchema = Schema.Struct({
  appointment: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  cob_level: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The level of insurance the eligibility check was run on. Can be one of the following: `Primary Insurance` or `Secondary Insurance`',
      readOnly: true,
    }),
  ),
  coverage_details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A variable size object containing the details of the eligibility check, if returned by the clearinghouse that ran the eligibility check',
      readOnly: true,
    }),
  ),
  coverage_subscriber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A variable size object containing subscriber information, if returned by the clearinghouse that ran the eligibility check',
      readOnly: true,
    }),
  ),
  eligibility: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "\nValue | Description\n--- | ----\n`'1'` | Active Coverage\n`'2'` | Active - Full Risk Capitation\n`'3'` | Active - Services Capitated\n`'4'` | Active - Services Capitated to Primary Care Physician\n`'5'` | Active - Pending Investigation\n`'6'` | Inactive\n`'7'` | Inactive - Pending Eligibility Update\n`'8'` | Inactive - Pending Investigation\n`'A'` | Co-Insurance\n`'B'` | Co-Payment\n`'C'` | Deductible\n`'CB'` | Coverage Basis\n`'D'` | Benefit Description\n`'E'` | Exclusions\n`'F'` | Limitations\n`'G'` | Out of Pocket (Stop Loss)\n`'H'` | Unlimited\n`'I'` | Non-Covered\n`'J'` | Cost Containment\n`'K'` | Reserve\n`'L'` | Primary Care Provider\n`'M'` | Pre-existing Condition\n`'MC'` | Managed Care Coordinator\n`'N'` | Services Restricted to Following Provider\n`'O'` | Not Deemed a Medical Necessity\n`'P'` | Benefit Disclaimer\n`'Q'` | Second Surgical Opinion Required\n`'R'` | Other or Additional Payor\n`'S'` | Prior Year(s) History\n`'T'` | Card(s) Reported Lost/Stolen\n`'U'` | Contact Following Entity for Eligibility or Benefit Information\n`'V'` | Cannot Process\n`'W'` | Other Source of Data\n`'X'` | Health Care Facility\n`'Y'` | Spend Down\n",
    }),
  ),
  patient: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  payer_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the payer as returned by the clearinghouse that ran the eligibility check',
    }),
  ),
  query_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the request was made',
      readOnly: true,
    }),
  ),
  request_service_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "\nValue | Description\n--- | ----\n`'1'` | Medical Care\n`'2'` | Surgical\n`'3'` | Consultation\n`'4'` | Diagnostic X-Ray\n`'5'` | Diagnostic Lab\n`'6'` | Radiation Therapy\n`'7'` | Anesthesia\n`'8'` | Surgical Assistance\n`'9'` | Other Medical\n`'10'` | Blood Charges\n`'11'` | Used Durable Medical Equipment\n`'12'` | Durable Medical Equipment Purchase\n`'13'` | Ambulatory Service Center Facility\n`'14'` | Renal Supplies in the Home\n`'15'` | Alternate Method Dialysis\n`'16'` | Chronic Renal Disease (CRD) Equipment\n`'17'` | Pre-Admission Testing\n`'18'` | Durable Medical Equipment Rental\n`'19'` | Pneumonia Vaccine\n`'20'` | Second Surgical Opinion\n`'21'` | Third Surgical Opinion\n`'22'` | Social Work\n`'23'` | Diagnostic Dental\n`'24'` | Periodontics\n`'25'` | Restorative\n`'26'` | Endodontics\n`'27'` | Maxillofacial Prosthetics\n`'28'` | Adjunctive Dental Services\n`'30'` | Health Benefit Plan Coverage\n`'32'` | Plan Waiting Period\n`'33'` | Chiropractic\n`'34'` | Chiropractic Office Visits\n`'35'` | Dental Care\n`'36'` | Dental Crowns\n`'37'` | Dental Accident\n`'38'` | Orthodontics\n`'39'` | Prosthodontics\n`'40'` | Oral Surgery\n`'41'` | Routine (Preventive) Dental\n`'42'` | Home Health Care\n`'43'` | Home Health Prescriptions\n`'44'` | Home Health Visits\n`'45'` | Hospice\n`'46'` | Respite Care\n`'47'` | Hospital\n`'48'` | Hospital - Inpatient\n`'49'` | Hospital - Room and Board\n`'50'` | Hospital - Outpatient\n`'51'` | Hospital - Emergency Accident\n`'52'` | Hospital - Emergency Medical\n`'53'` | Hospital - Ambulatory Surgical\n`'54'` | Long Term Care\n`'55'` | Major Medical\n`'56'` | Medically Related Transportation\n`'57'` | Air Transportation\n`'58'` | Cabulance\n`'59'` | Licensed Ambulance\n`'60'` | General Benefits\n`'61'` | In-vitro Fertilization\n`'62'` | MRI/CAT Scan\n`'63'` | Donor Procedures\n`'64'` | Acupuncture\n`'65'` | Newborn Care\n`'66'` | Pathology\n`'67'` | Smoking Cessation\n`'68'` | Well Baby Care\n`'69'` | Maternity\n`'70'` | Transplants\n`'71'` | Audiology Exam\n`'72'` | Inhalation Therapy\n`'73'` | Diagnostic Medical\n`'74'` | Private Duty Nursing\n`'75'` | Prosthetic Device\n`'76'` | Dialysis\n`'77'` | Otological Exam\n`'78'` | Chemotherapy\n`'79'` | Allergy Testing\n`'80'` | Immunizations\n`'81'` | Routine Physical\n`'82'` | Family Planning\n`'83'` | Infertility\n`'84'` | Abortion\n`'85'` | AIDS\n`'86'` | Emergency Services\n`'87'` | Cancer\n`'88'` | Pharmacy\n`'89'` | Free Standing Prescription Drug\n`'90'` | Mail Order Prescription Drug\n`'91'` | Brand Name Prescription Drug\n`'92'` | Generic Prescription Drug\n`'93'` | Podiatry\n`'94'` | Podiatry - Office Visits\n`'95'` | Podiatry - Nursing Home Visits\n`'96'` | Professional (Physician)\n`'97'` | Anesthesiologist\n`'98'` | Professional (Physician) Visit - Office\n`'99'` | Professional (Physician) Visit - Inpatient\n`'A0'` | Professional (Physician) Visit - Outpatient\n`'A1'` | Professional (Physician) Visit - Nursing Home\n`'A2'` | Professional (Physician) Visit - Skilled Nursing Facility\n`'A3'` | Professional (Physician) Visit - Home\n`'A4'` | Psychiatric\n`'A5'` | Psychiatric - Room and Board\n`'A6'` | Psychotherapy\n`'A7'` | Psychiatric - Inpatient\n`'A8'` | Psychiatric - Outpatient\n`'A9'` | Rehabilitation\n`'AA'` | Rehabilitation - Room and Board\n`'AB'` | Rehabilitation - Inpatient\n`'AC'` | Rehabilitation - Outpatient\n`'AD'` | Occupational Therapy\n`'AE'` | Physical Medicine\n`'AF'` | Speech Therapy\n`'AG'` | Skilled Nursing Care\n`'AH'` | Skilled Nursing Care - Room and Board\n`'AI'` | Substance Abuse\n`'AJ'` | Alcoholism\n`'AK'` | Drug Addiction\n`'AL'` | Vision (Optometry)\n`'AM'` | Frames\n`'AN'` | Routine Exam\n`'AO'` | Lenses\n`'AQ'` | Nonmedically Necessary Physical\n`'AR'` | Experimental Drug Therapy\n`'B1'` | Burn Care\n`'B2'` | Brand Name Prescription Drug - Formulary\n`'B3'` | Brand Name Prescription Drug - Non-Formulary\n`'BA'` | Independent Medical Evaluation\n`'BB'` | Partial Hospitalization (Psychiatric)\n`'BC'` | Day Care (Psychiatric)\n`'BD'` | Cognitive Therapy\n`'BE'` | Massage Therapy\n`'BF'` | Pulmonary Rehabilitation\n`'BG'` | Cardiac Rehabilitation\n`'BH'` | Pediatric\n`'BI'` | Nursery\n`'BJ'` | Skin\n`'BK'` | Orthopedic\n`'BL'` | Cardiac\n`'BM'` | Lymphatic\n`'BN'` | Gastrointestinal\n`'BP'` | Endocrine\n`'BQ'` | Neurology\n`'BR'` | Eye\n`'BS'` | Invasive Procedures\n`'BT'` | Gynecological\n`'BU'` | Obstetrical\n`'BV'` | Obstetrical/Gynecological\n`'BW'` | Mail Order Prescription Drug: Brand Name\n`'BX'` | Mail Order Prescription Drug: Generic\n`'BY'` | Physician Visit - Office: Sick\n`'BZ'` | Physician Visit - Office: Well\n`'C1'` | Coronary Care\n`'CA'` | Private Duty Nursing - Inpatient\n`'CB'` | Private Duty Nursing - Home\n`'CC'` | Surgical Benefits - Professional (Physician)\n`'CD'` | Surgical Benefits - Facility\n`'CE'` | Mental Health Provider - Inpatient\n`'CF'` | Mental Health Provider - Outpatient\n`'CG'` | Mental Health Facility - Inpatient\n`'CH'` | Mental Health Facility - Outpatient\n`'CI'` | Substance Abuse Facility - Inpatient\n`'CJ'` | Substance Abuse Facility - Outpatient\n`'CK'` | Screening X-ray\n`'CL'` | Screening laboratory\n`'CM'` | Mammogram, High Risk Patient\n`'CN'` | Mammogram, Low Risk Patient\n`'CO'` | Flu Vaccination\n`'CP'` | Eyewear and Eyewear Accessories\n`'CQ'` | Case Management\n`'DG'` | Dermatology\n`'DM'` | Durable Medical Equipment\n`'DS'` | Diabetic Supplies\n`'GF'` | Generic Prescription Drug - Formulary\n`'GN'` | Generic Prescription Drug - Non-Formulary\n`'GY'` | Allergy\n`'IC'` | Intensive Care\n`'MH'` | Mental Health\n`'NI'` | Neonatal Intensive Care\n`'ON'` | Oncology\n`'PT'` | Physical Therapy\n`'PU'` | Pulmonary\n`'RN'` | Renal\n`'RT'` | Residential Psychiatric Treatment\n`'TC'` | Transitional Care\n`'TN'` | Transitional Nursery Care\n`'UC'` | Urgent Care\n",
    }),
  ),
  service_type_description: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
})

export type Coverage = Schema.Schema.Type<typeof CoverageSchema>

export const CustomAppointmentFieldTypeSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the object has been soft-deleted and should not be used',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  field_desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the custom field' }),
  ),
  field_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "displayed order in patient's demographic page",
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type CustomAppointmentFieldType = Schema.Schema.Type<typeof CustomAppointmentFieldTypeSchema>

export const CustomInsurancePlanNameSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List custom appointment fields defined by the doctor with the given ID',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  insurance_plan_name: Schema.optionalKey(Schema.String.annotate({ description: 'Custom name' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User who created the custom insurance plan name',
      readOnly: true,
    }),
  ),
})

export type CustomInsurancePlanName = Schema.Schema.Type<typeof CustomInsurancePlanNameSchema>

export const CustomPatientFieldTypeSchema = Schema.Struct({
  allowed_values: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allowed values if needed. Values must be separated by comma `,`',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the object has been soft-deleted, and should not be used',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: '' }),
  template_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom Patient Demographics with `template_name` set can be inserted into clinical notes via Form Builder. Only letters (a-z or A-Z), numbers (0-9) or underscore(_) are allowed for template name.',
    }),
  ),
})

export type CustomPatientFieldType = Schema.Schema.Type<typeof CustomPatientFieldTypeSchema>

export const CustomVitalTypeSchema = Schema.Struct({
  allowed_values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: '' })).annotate({
      description:
        "If `data_type` is `single_sel`, this is the array of values in the select's dropdown.",
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the object has been soft-deleted and should not be used',
    }),
  ),
  data_type: Schema.optionalKey(
    Schema.Literals(['text', 'number', 'single_sel']).annotate({
      description: 'One of `text`, `number`, or `single_sel`',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  doctor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the doctor who created the custom vital',
      readOnly: true,
    }),
  ),
  fraction_delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `is_fraction_field` is true, this is the character separating the numerator and denominator',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  is_fraction_field: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  unit: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type CustomVitalType = Schema.Schema.Type<typeof CustomVitalTypeSchema>

export const DoctorSchema = Schema.Struct({
  cell_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  country: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Two-letter conutry code. Default is `US`' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  group_npi_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  home_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  is_account_suspended: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Indicates the doctor's account is suspended or not" }),
  ),
  job_title: Schema.optionalKey(
    Schema.Literals([
      '',
      'Provider/Staff (Private Practice)',
      'Provider/Staff (Hospital)',
      'Patients/Interview Candidate',
      'Educator/Student',
      'API/Developer',
      'Consultant',
      'Other',
    ]).annotate({ description: '' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  npi_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If both this field and `group_npi_number` are set, prefer this field',
    }),
  ),
  office_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  practice_group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
      readOnly: true,
    }),
  ),
  practice_group_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  profile_picture: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  specialty: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  timezone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type Doctor = Schema.Schema.Type<typeof DoctorSchema>

export const DoctorFeeScheduleSchema = Schema.Struct({
  allowed_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Typical allowed amount for payer. Not used if blank.' }),
  ),
  base_price: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  billing_description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  cash_price: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  code_type: Schema.optionalKey(
    Schema.Literals(['CPT', 'HCPCS', 'Custom', 'ICD9', 'ICD10', 'Revenue']).annotate({
      description: '',
    }),
  ),
  cpt_hcpcs_modifier1: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  cpt_hcpcs_modifier2: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '' }),
  ),
  cpt_hcpcs_modifier3: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '' }),
  ),
  cpt_hcpcs_modifier4: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  doctor: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  insured_out_of_network_price: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  insured_price: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  ndc_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  ndc_quantity: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  ndc_units: Schema.optionalKey(
    Schema.Literals(['F2', 'GR', 'ME', 'ML', 'UN']).annotate({ description: '' }),
  ),
  office: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  payer_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fee Schedule pricing specific to this payer, if null, then applies as default to all payers without a more specific fee schedule.',
    }),
  ),
  picklist_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional: Category to organize the code into.' }),
  ),
  plan_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of insurance plan.' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type DoctorFeeSchedule = Schema.Schema.Type<typeof DoctorFeeScheduleSchema>

export const DoctorMessageSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, indicates that the message has been soft-deleted',
      readOnly: true,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Files are passed using `multipart/form-data` encoding, but returned as URLs.',
    }),
  ),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  message_notes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        created_by: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ID of `/api/users` who created the note',
            readOnly: true,
          }),
        ),
        text: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the note' })),
      }).annotate({ description: 'Additional note' }),
    ).annotate({ description: 'Array of notes attached to the message' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of `/api/users` who owns the message, who may be the doctor themselves or one of their staff members',
    }),
  ),
  patient: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of patient that the message concerns, if applicable',
    }),
  ),
  read: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  received_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  responsible_user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of `/api/users` who has been assigned to process the message, who may be the doctor themselves or one of their staff members',
    }),
  ),
  starred: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  title: Schema.String.annotate({ description: '' }),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '\nValue | Description\n----- | -----------\n`"GP"` | Generated PDF\n`"GC"` | Generated CSV\n`"GZ"` | Generated ZIP\n`"IF"` | Incoming Fax\n`"OF"` | Outgoing Fax\n`"IL"` | Incoming Labs\n`"IR"` | Inbound Referrals\n`"OR"` | Outbound Referrals\n`"IE"` | Incoming eRx\n`"OA"` | Online Appointments\n`"PO"` | Patient Onboarding\n`"PI"` | Patient Incoming Message\n`"PM"` | Patient Outgoing Message\n`"OO"` | Demo Meeting Message\n`"OD"` | Outbound Direct Message\n`"ID"` | Inbound Direct Message\n',
    }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  workflow_step: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used by doctors and their staff to keep track of what step of processing the message is in',
      readOnly: true,
    }),
  ),
})

export type DoctorMessage = Schema.Schema.Type<typeof DoctorMessageSchema>

export const EOBObjectSchema = Schema.Struct({
  check_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date of check. If missing, default to the date when the request is made',
    }),
  ),
  deposit_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date when EOB gets deposited.' }),
  ),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  insurance_payer_id: Schema.String.annotate({ description: '' }),
  insurance_payer_name: Schema.String.annotate({ description: '' }),
  insurance_payer_trace_number: Schema.String.annotate({ description: '' }),
  payment_method: Schema.optionalKey(
    Schema.Literals(['', 'ACH', 'BOPCCP', 'BOPCTX', 'CHK', 'FWT', 'VPAY', 'NON']).annotate({
      description:
        '`""` - Unknown, `"ACH"` - Automated Clearing House (ACH), `"BOPCCP"` - Cash Concentration/Disbursement plus Addenda (CCD+) (ACH), `"BOPCTX"` - Corporate Trade Exchange (CTX) (ACH), `"CHK"` - Check, `"FWT"` - Federal Reserve Funds/Wire Transfer - Nonrepetitive, `"VPAY"` - vPayment, `"NON"` - Non-Payment Data',
    }),
  ),
  posted_date: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  scanned_eob: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  total_paid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount paid. If missing, default to 0.00' }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type EOBObject = Schema.Schema.Type<typeof EOBObjectSchema>

export const ImplantableDeviceSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
  brand_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  expiration_date: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  gmdn_pt_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '"GMDN PT Name" or "SNOMED CT Description" mapped to the attribute in  the "GMDN PT Name"',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  manufacturing_date: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: true }),
  ),
  patient: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  procedure: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of `/api/procedures` object', readOnly: true }),
  ),
  serial_number: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description: "One of `'active'` or `'inactive'`",
      readOnly: true,
    }),
  ),
  udi: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  version_or_model: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type ImplantableDevice = Schema.Schema.Type<typeof ImplantableDeviceSchema>

export const InsuranceSchema = Schema.Struct({
  payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  payer_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  state: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type Insurance = Schema.Schema.Type<typeof InsuranceSchema>

export const InventoryCategorySchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the category is archived or not' }),
  ),
  category_type: Schema.optionalKey(
    Schema.Literals(['vaccine', 'product', 'service']).annotate({
      description: 'Can be one of `"vaccine"`, `"product"` or `"service"`',
    }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the inventory category' }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type InventoryCategory = Schema.Schema.Type<typeof InventoryCategorySchema>

export const InventoryVaccineSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of `/api/inventory_categories`',
    }),
  ),
  cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Base cost for consumables.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  current_quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This field can onlyu be changed by creating new patient vaccine record. Current quantity of an inventory vaccine is calculated by subtract number of records pointing to this inventory from the original quantity value.',
      readOnly: true,
    }),
  ),
  cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  expiry: Schema.optionalKey(
    Schema.String.annotate({ description: 'When will the vaccine expire' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  lot_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  manufacturer: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  manufacturer_code: Schema.String.annotate({ description: '' }),
  name: Schema.String.annotate({ description: '' }),
  note: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  original_quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Default to zero' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  price_with_tax: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  sales_tax_applicable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is sales tax applicable to this service/product? Default to false',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive', 'archived', 'voided']).annotate({
      description:
        'Status of vaccine, could be one of `active`, `inactive`, `archived`, `voided`, default to `active`',
    }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  vaccination_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default to `"standard vaccine"`' }),
  ),
})

export type InventoryVaccine = Schema.Schema.Type<typeof InventoryVaccineSchema>

export const LabOrderSchema = Schema.Struct({
  accession_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'For external use only' }),
  ),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  documents: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'ID of an associated lab document' }),
    ).annotate({ description: 'Associated `/lab_documents` objects', readOnly: true }),
  ),
  icd10_codes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.annotate({ description: 'The numeric ICD-10 code' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Short description  of the ICD-10 code',
            readOnly: true,
          }),
        ),
      }).annotate({ description: '' }),
    ).annotate({ description: 'ICD-10 codes of the conditions which the tests concerns.' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  notes: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  priority: Schema.optionalKey(
    Schema.Literals(['N', 'S']).annotate({
      description: '`"Normal"` or `"STAT"`. Default `"Normal"`',
    }),
  ),
  requisition_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID printed on the requisition PDF. Generally the same as id.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Equivalent to HL7\'s ORC.5. Defaults to `"N"`.\nValue | Notes\n----- | -----\n`"N"` | not sent                                          |\n`"Q"` | queued for processing                             |\n`"A"` | `ABN (Advance Beneficiary Notice)` required       |\n`"S"` | send                                              |\n`"R"` | results received                                  |\n`"E"` | error                                             |\n',
    }),
  ),
  sublab: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the order was submitted. Defaults to now',
      readOnly: true,
    }),
  ),
})

export type LabOrder = Schema.Schema.Type<typeof LabOrderSchema>

export const LabOrderDocumentSchema = Schema.Struct({
  document: Schema.String.annotate({ description: '' }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  lab_order: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the order this document is associated with',
  }),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the document was uploaded',
      readOnly: true,
    }),
  ),
  type: Schema.Literals(['REQ', 'ABN', 'R-A', 'RES']).annotate({
    description:
      '\nValue | Notes\n----- | -----\n`"REQ"` | requisition form                                              |\n`"ABN"` | `ABN (Advance Beneficiary Notice)`                            |\n`"R-A"` | requisition form and :abbr:`ABN (Advance Beneficiary Notice)` |\n`"RES"` | lab results                                                   |\n',
  }),
})

export type LabOrderDocument = Schema.Schema.Type<typeof LabOrderDocumentSchema>

export const LabResultSchema = Schema.Struct({
  abnormal_status: Schema.optionalKey(
    Schema.Literals([
      'L',
      'LL',
      'H',
      'HH',
      '<',
      '>',
      'A',
      'AA',
      'S',
      'R',
      'I',
      'NEG',
      'POS',
      'N',
      '',
    ]).annotate({
      description:
        "\nValue | Notes\n----- | -----\n`'L'` | `'low'`\n`'LL'` | `'alert low'`\n`'H'` | `'high'`\n`'HH'` | `'alert high'`\n`'<'` | `'panic low'`\n`'>'` | `'panic high'`\n`'A'` | `'abnormal'`\n`'AA'` | `'very abnormal'`\n`'S'` | `'susceptible'`\n`'R'` | `'resistant'`\n`'I'` | `'intermediate'`\n`'NEG'` | `'negative'`\n`'POS'` | `'positive'`\n`'N'` | `'normal'`\n`''` | `'no comment'`\n",
    }),
  ),
  comments: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  document: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of `/lab_documents` object for the result',
  }),
  group_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is the code used for grouping result data.' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  is_abnormal: Schema.optionalKey(
    Schema.String.annotate({
      description: "If true, the result will be flagged for the doctor's attention",
    }),
  ),
  lab_order: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of `/lab_orders` object the result belongs to',
      readOnly: true,
    }),
  ),
  lab_test: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of `/lab_tests` object for the result',
  }),
  normal_range: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When ``value_is_numeric`` is True, this parameter must be a string of the form ``"<lower> <upper>", where both lower and upper are numerical``',
    }),
  ),
  observation_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  observation_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'For example, ``"Blood Urea Nitrogen (BUN)"``' }),
  ),
  specimen_received: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  status: Schema.Literals(['P', 'I', 'C', 'F', 'X']).annotate({
    description:
      "\nValue | Notes\n----- | -----\n`'P'` | `'preliminary'`\n`'I'` | `'pending'`\n`'C'` | `'correction'`\n`'F'` | `'final'`\n`'X'` | `'canceled'`\n",
  }),
  test_performed: Schema.String.annotate({ description: '' }),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit used for the value' })),
  value: Schema.String.annotate({ description: '' }),
  value_is_numeric: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Default to `False`' }),
  ),
})

export type LabResult = Schema.Schema.Type<typeof LabResultSchema>

export const LabTestSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  collection_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the specimen were collected' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of the ICD-10 code' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  internal_notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notes which are meant for, and read by, the labs' }),
  ),
  lab_order: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of associated lab order',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name for the test' })),
  report_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes which are not meant for labs, but are copied on the results.',
    }),
  ),
  specimen_condition: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  specimen_source: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  specimen_total_volume: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  status: Schema.optionalKey(
    Schema.Literals(['P', 'I', 'C', 'F', 'X']).annotate({
      description:
        'One of `"preliminary"`, `"pending"`, `"correction"`, `"final"` or `"canceled"`. Defaults to `"preliminary"`',
    }),
  ),
})

export type LabTest = Schema.Schema.Type<typeof LabTestSchema>

export const LabVendorLocationSchema = Schema.Struct({
  facility_code: Schema.String.annotate({
    description: 'Used for identifying the lab in orders and results',
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: '' }),
  vendor_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type LabVendorLocation = Schema.Schema.Type<typeof LabVendorLocationSchema>

export const LineItemTransactionSchema = Schema.Struct({
  adjustment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Adjustment from total billed' }),
  ),
  adjustment_group_code: Schema.optionalKey(
    Schema.Literals(['', 'CO', 'OA', 'PI', 'PR']).annotate({
      description: 'Group code for adjustment',
      readOnly: true,
    }),
  ),
  adjustment_reason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Reason for adjustment' }),
  ),
  appointment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Appointment ID' }),
  ),
  check_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date of check', readOnly: true }),
  ),
  claim_status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Status of claim', readOnly: true }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Doctor ID' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  ins_name: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Can be one of the following, `1`(Primary Insurance), `2`(Secondary Insurance)',
    }),
  ),
  ins_paid: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  line_item: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of `/api/line_item` object' }),
  ),
  patient: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  posted_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date when transaction is created', readOnly: true }),
  ),
  trace_number: Schema.optionalKey(Schema.String.annotate({ description: 'Check number' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type LineItemTransaction = Schema.Schema.Type<typeof LineItemTransactionSchema>

export const OfficeSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the object has been soft-deleted and should not be used',
    }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  country: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Two-letter country code', readOnly: true }),
  ),
  doctor: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the doctor who owns the office', readOnly: true }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Truncated to the hour. Default is `24:00`' }),
  ),
  exam_rooms: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  fax_number: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  online_scheduling: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Default is `false`' }),
  ),
  online_timeslots: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '`0`(Monday), ..., `6`(Sunday)',
          }),
        ),
        hour: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'From `0` to `23`' }),
        ),
        minute: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'One of `0`, `15`, `30` or `45`',
          }),
        ),
      }).annotate({ description: '' }),
    ).annotate({ description: 'Array of timslots' }),
  ),
  phone_number: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  start_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Truncated to the hour. Default is `00:00:00`' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Two-letter abbreviation', readOnly: true }),
  ),
  tax_id_number_professional: Schema.optionalKey(
    Schema.String.annotate({ description: 'Billing Tax ID #', readOnly: true }),
  ),
  zip_code: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type Office = Schema.Schema.Type<typeof OfficeSchema>

export const PatientSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  auto_accident_insurance: Schema.optionalKey(
    Schema.Struct({
      auto_accident_case_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_claim_rep_address: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_claim_rep_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_claim_rep_is_insurer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Is the insurer's claim representative the insurer?",
        }),
      ),
      auto_accident_claim_rep_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_claim_rep_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      auto_accident_claim_rep_zip: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_company: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_date_of_accident: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_disabled_from_date: Schema.optionalKey(
        Schema.String.annotate({ description: 'Patient was disabled (unable to work) from' }),
      ),
      auto_accident_disabled_to_date: Schema.optionalKey(
        Schema.String.annotate({ description: 'Patient was disabled (unable to work) to' }),
      ),
      auto_accident_had_similar_condition: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Has the patient had same or similar condition?' }),
      ),
      auto_accident_is_subscriber_the_patient: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "True if the insurance policy is under patient's own name.",
        }),
      ),
      auto_accident_notes: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_patient_relationship_to_subscriber: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      auto_accident_payer_address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_payer_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_payer_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Auto Accident Payer ID' }),
      ),
      auto_accident_payer_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      auto_accident_payer_zip: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_policy_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      auto_accident_return_to_work_date: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If still disabled, patient should be able to return to work on',
        }),
      ),
      auto_accident_significant_injury: Schema.optionalKey(
        Schema.Literals(['YES', 'NO', 'N\A']).annotate({ description: '' }),
      ),
      auto_accident_significant_injury_notes: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_similar_condition_date: Schema.optionalKey(
        Schema.String.annotate({ description: 'Date of same or similar condition' }),
      ),
      auto_accident_similar_condition_notes: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_state_of_occurrence: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      auto_accident_still_under_care: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Is patient still under your care for this condition?',
        }),
      ),
      auto_accident_subscriber_address: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_city: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_date_of_birth: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_first_name: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_last_name: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_middle_name: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_phone_number: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_social_security: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      auto_accident_subscriber_suffix: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_subscriber_zip_code: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_treatment_duration: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      auto_accident_will_require_therapy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Will the patient require rehabilitation and/or occupational therapy as a result of the injuries sustained in this accident?',
        }),
      ),
      auto_accident_will_require_therapy_rec: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
    }).annotate({ description: '' }),
  ),
  cell_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  chart_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Automatically set using first & last name if absent' }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  copay: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  custom_demographics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field_type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the `/api/custom_demographics` object',
          }),
        ),
        updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        value: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      }).annotate({ description: 'Custom demographic values the patient has' }),
    ).annotate({ description: '' }),
  ),
  date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  date_of_first_appointment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date of first patient visit.' }),
  ),
  date_of_last_appointment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date of previous patient visit' }),
  ),
  default_pharmacy: Schema.optionalKey(
    Schema.String.annotate({ description: "ncpdp id of patient's default pharmacy" }),
  ),
  disable_sms_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If True, suppress SMS/Txt messages to this patient even if we have a cell phone # for them.',
    }),
  ),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  emergency_contact_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  emergency_contact_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  emergency_contact_relation: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  employer: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  employer_address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  employer_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  employer_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Two-letter abbreviation' }),
  ),
  employer_zip_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  ethnicity: Schema.optionalKey(
    Schema.Literals(['blank', 'hispanic', 'not_hispanic', 'declined']).annotate({
      description: 'One of `"blank"`, `"hispanic"`, `"not_hispanic"` or `"declined"`',
    }),
  ),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  gender: Schema.Literals(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']).annotate({
    description: 'One of `"Male"`, `"Female"`, or `"Other"`',
  }),
  home_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  middle_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Common name for patient, should be used instead of first name if supplied.',
    }),
  ),
  office_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  offices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt()).annotate({ description: '' })).annotate({
      description: 'IDs of every office this patient has been to',
    }),
  ),
  patient_flags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
        color: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        doctor: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of doctor who owns the flag',
          }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        priority: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      }).annotate({ description: 'Array of patien flag type objects' }),
    ).annotate({
      description: 'Possible patient flag type that can be attached to the patient',
      readOnly: true,
    }),
  ),
  patient_flags_attached: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: true })),
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        flag_text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description of the patient flag' }),
        ),
        flag_type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the associated `/api/patient_flag_types` object',
          }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      }).annotate({ description: 'Array of patient flag objects' }),
    ).annotate({ description: 'Patient flags attached to the patient' }),
  ),
  patient_payment_profile: Schema.optionalKey(
    Schema.Literals([
      '',
      'Cash',
      'Insurance',
      'Insurance Out of Network',
      'Auto Accident',
      "Worker's Comp",
    ]).annotate({
      description:
        'One of `""`, `"Cash"`, `"Insurance"`, `"Insurance Out of Network"`, `"Auto Accident"` or `"Worker\'s Comp"`.<br>**Note:** Patient must already have either `primary_insurance` or `secondary_insurance` or new `primary_insurance` or `secondary_insurance` is passed in request if `Insurance`, `Auto Accident` or `Worker\'s Comp` payment profiles are chosen.',
    }),
  ),
  patient_photo: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  patient_photo_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cannot be passed without `patient_photo`' }),
  ),
  patient_status: Schema.optionalKey(
    Schema.Literals(['A', 'I', 'D']).annotate({
      description: 'One of `"A"` (active), `"I"` (inactive), `"D"` (inactive-deceased)',
    }),
  ),
  preferred_language: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Use ISO 639 alpha-3 codes' }),
  ),
  primary_care_physician: Schema.optionalKey(
    Schema.String.annotate({ description: 'Referring doctor for this patient' }),
  ),
  primary_insurance: Schema.optionalKey(
    Schema.Struct({
      insurance_claim_office_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Insurance office phone number' }),
      ),
      insurance_company: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_group_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_group_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_id_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_plan_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of insurance plan.' }),
      ),
      insurance_plan_type: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      is_subscriber_the_patient: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "True if the insurance policy is under patient's own name. Defaults to true",
        }),
      ),
      patient_relationship_to_subscriber: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'HCFA/1500 individual relationship code' }),
      ),
      photo_back: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo of back of insurance card' }),
      ),
      photo_front: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo of front of insurance card' }),
      ),
      subscriber_address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_country: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Two-letter country code' }),
      ),
      subscriber_date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_gender: Schema.optionalKey(
        Schema.Literals(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']).annotate({
          description: 'One of `"Male"` or `"Female"`',
        }),
      ),
      subscriber_last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_middle_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_social_security: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Two-letter state code' }),
      ),
      subscriber_suffix: Schema.optionalKey(
        Schema.String.annotate({ description: 'E.g. `"II"` or `"III"`' }),
      ),
      subscriber_zip_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({
      description:
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
    }),
  ),
  race: Schema.optionalKey(
    Schema.Literals([
      'blank',
      'indian',
      'asian',
      'black',
      'hawaiian',
      'white',
      'other',
      'declined',
    ]).annotate({
      description:
        'One of `"blank"`, `"indian"`, `"asian"`, `"black"`, `"hawaiian"`, `"white"` or `"declined"`',
    }),
  ),
  referring_doctor: Schema.optionalKey(
    Schema.Struct({
      address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      fax: Schema.optionalKey(
        Schema.String.annotate({ description: 'Should follow format "xxx-xx-xxxx"' }),
      ),
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      middle_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      npi: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      phone: Schema.optionalKey(
        Schema.String.annotate({ description: 'Should follow format "xxx-xx-xxxx"' }),
      ),
      provider_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      provider_qualifier: Schema.optionalKey(
        Schema.Literals(['', '0B', '1G', 'G2']).annotate({
          description:
            "Can be one of following, `''`, `'0B'`(State License #), `'1G'`(Provider UPIN #), `'G2'`(Provider Commercial #)",
        }),
      ),
      specialty: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            "Can be one of following, `''`, `'Acupuncture'`, `'Advanced Practice Midwife'`, `'Aesthetic Medicine'`, `'Aesthetician'`, `'Allergist/Immunologist'`, `'Anesthesiologist'`, `'Cardiac Electrophysiologist'`, `'Cardiologist'`, `'Cardiothoracic Surgeon'`, `'Child/Adolescent Psychiatry'`, `'Chiropractor'`, `'Clinical Social Worker'`, `'Colorectal Surgeon'`, `'Correactology'`, `'Cosmetic Medicine'`, `'Counselor Mental Health'`, `'Counselor Professional'`, `'Counselor'`, `'Dentist'`, `'Diabetology'`, `'Dermatologist'`, `'Diagnostic Medical Sonographer'`, `'Dietitian, Registered'`, `'Ear-Nose-Throat Specialist (ENT)'`, `'Emergency Medicine Physician'`, `'Endocrinologist'`, `'Endodontist'`, `'Epidemiologist'`, `'Family Practitioner'`, `'Gastroenterologist'`, `'General Practice'`, `'General Surgeon'`, `'Geneticist'`, `'Geriatrician'`, `'Gerontologist'`, `'Gynecologist (no OB)'`, `'Gynegologic Oncologist'`, `'Hand Surgeon'`, `'Hematologist'`, `'Home Care'`, `'Hospice'`, `'Hospitalist'`, `'Infectious Disease Specialist'`, `'Integrative and Functional Medicine'`, `'Integrative Medicine'`, `'Internist'`, `'Interventional Radiology'`, `'Laboratory Medicine Specialist'`, `'Laser Surgery'`, `'Massage Therapist'`, `'Naturopathic Physician'`, `'Neonatologist'`, `'Nephrologist'`, `'Neurologist'`, `'Neuropsychology'`, `'Neurosurgeon'`, `'Not Actively Practicing'`, `'Nuclear Medicine Specialist'`, `'Nurse Practitioner'`, `'Nursing'`, `'Nutritionist'`, `'Obstetrician/Gynecologist'`, `'Occupational Medicine'`, `'Occupational Therapist'`, `'Oncologist'`, `'Ophthalmologist'`, `'Optometrist'`, `'Oral Surgeon'`, `'Orofacial Pain'`, `'Orthodontist'`, `'Orthopedic Surgeon'`, `'Orthotist'`, `'Other'`, `'Pain Management Specialist'`, `'Pathologist'`, `'Pediatric Dentist'`, `'Pediatric Gastroenterology'`, `'Pediatric Surgeon'`, `'Pediatrician'`, `'Perinatologist'`, `'Periodontist'`, `'Physical Medicine and Rehab Specialist'`, `'Physical Therapist'`, `'Physician Assistant'`, `'Plastic Surgeon'`, `'Podiatrist'`, `'Preventive-Aging Medicine'`, `'Preventive Medicine/Occupational-Environmental Medicine'`, `'Primary Care Physician'`, `'Prosthetist'`, `'Prosthodontist'`, `'Psychiatrist'`, `'Psychologist'`, `'Public Health Professional'`, `'Pulmonologist'`, `'Radiation Oncologist'`, `'Radiologist'`, `'Registered Nurse'`, `'Religious Nonmedical Practitioner'`, `'Reproductive Endocrinologist'`, `'Reproductive Medicine'`, `'Rheumatologist'`, `'Sleep Medicine'`, `'Speech-Language Pathologist'`, `'Sports Medicine Specialist'`, `'Urologist'`, `'Urgent Care'`, `'Vascular Surgeon'`",
        }),
      ),
      suffix: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({ description: '' }),
  ),
  referring_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Referring source.' }),
  ),
  responsible_party_email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  responsible_party_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  responsible_party_phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  responsible_party_relation: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  secondary_insurance: Schema.optionalKey(
    Schema.Struct({
      insurance_claim_office_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Insurance office phone number' }),
      ),
      insurance_company: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_group_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_group_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_id_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_plan_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of insurance plan.' }),
      ),
      insurance_plan_type: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      is_subscriber_the_patient: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "True if the insurance policy is under patient's own name. Defaults to true",
        }),
      ),
      patient_relationship_to_subscriber: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'HCFA/1500 individual relationship code' }),
      ),
      photo_back: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo of back of insurance card' }),
      ),
      photo_front: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo of front of insurance card' }),
      ),
      subscriber_address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_country: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Two-letter country code' }),
      ),
      subscriber_date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_gender: Schema.optionalKey(
        Schema.Literals(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']).annotate({
          description: 'One of `"Male"` or `"Female"`',
        }),
      ),
      subscriber_last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_middle_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_social_security: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Two-letter state code' }),
      ),
      subscriber_suffix: Schema.optionalKey(
        Schema.String.annotate({ description: 'E.g. `"II"` or `"III"`' }),
      ),
      subscriber_zip_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({
      description:
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
    }),
  ),
  social_security_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'Two-letter abbreviation' })),
  tertiary_insurance: Schema.optionalKey(
    Schema.Struct({
      insurance_claim_office_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Insurance office phone number' }),
      ),
      insurance_company: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_group_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_group_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_id_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      insurance_plan_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of insurance plan.' }),
      ),
      insurance_plan_type: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      is_subscriber_the_patient: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "True if the insurance policy is under patient's own name. Defaults to true",
        }),
      ),
      patient_relationship_to_subscriber: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'HCFA/1500 individual relationship code' }),
      ),
      photo_back: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo of back of insurance card' }),
      ),
      photo_front: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo of front of insurance card' }),
      ),
      subscriber_address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_country: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Two-letter country code' }),
      ),
      subscriber_date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_gender: Schema.optionalKey(
        Schema.Literals(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU']).annotate({
          description: 'One of `"Male"` or `"Female"`',
        }),
      ),
      subscriber_last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_middle_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_social_security: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      subscriber_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Two-letter state code' }),
      ),
      subscriber_suffix: Schema.optionalKey(
        Schema.String.annotate({ description: 'E.g. `"II"` or `"III"`' }),
      ),
      subscriber_zip_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({
      description:
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
    }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  workers_comp_insurance: Schema.optionalKey(
    Schema.Struct({
      property_and_casualty_agency_claim_number: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      workers_comp_carrier_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_case_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_company: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_date_of_accident: Schema.optionalKey(
        Schema.String.annotate({ description: '' }),
      ),
      workers_comp_group_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_group_number: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_notes: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_payer_address: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_payer_city: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_payer_state: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      workers_comp_payer_zip: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_state_of_occurrence: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: '' }),
      ),
      workers_comp_wcb: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      workers_comp_wcb_rating_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }).annotate({ description: '' }),
  ),
  zip_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type Patient = Schema.Schema.Type<typeof PatientSchema>

export const PatientAllergySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the allergy, such as `"Cat hair"`' }),
  ),
  doctor: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Id of the doctor who diagnosed the allergy',
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any additional notes from the provider' }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  reaction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short description of the patient\'s allergic reaction, such as `"Hives"`',
    }),
  ),
  rxnorm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the allergy is a drug allergy, this is the RxNorm code of the drug',
    }),
  ),
  snomed_reaction: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'SNOMED code for the reaction. For possible SnoMED codes, please see [this link from PHIN VADS](https://phinvads.cdc.gov/vads/ViewValueSet.action?id=896AABB4-5ACD-DE11-913D-0015173D1785)',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description: 'One of `"active"`, `"inactive"`. If absent in `POST`, default to `"active"`',
    }),
  ),
})

export type PatientAllergy = Schema.Schema.Type<typeof PatientAllergySchema>

export const PatientAmendmentSchema = Schema.Struct({
  amendment_file: Schema.String.annotate({
    description: "A PDF file containing the amended information for the patient's record",
  }),
  amendment_name: Schema.String.annotate({ description: '' }),
  appointment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the appointment to which the amendment applies, if any. If present, the `amendment_file` will be appended to the clinical note for this appointment.',
    }),
  ),
  comments: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the doctor who owns the amendment',
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the patient to whom the amendment applies',
  }),
})

export type PatientAmendment = Schema.Schema.Type<typeof PatientAmendmentSchema>

export const PatientCommunicationSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code from different code system' }),
  ),
  code_system: Schema.optionalKey(
    Schema.String.annotate({ description: 'Can be `SNOMEDCT`, `LOINC`' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  effective_time: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  value_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code from different code system represent communication value',
    }),
  ),
  value_code_system: Schema.optionalKey(
    Schema.String.annotate({ description: 'Can be `SNOMEDCT`, `ICD10CM`, `LOINC`' }),
  ),
  value_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of value', readOnly: true }),
  ),
})

export type PatientCommunication = Schema.Schema.Type<typeof PatientCommunicationSchema>

export const PatientDrugSchema = Schema.Struct({
  appointment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Appointment ID corresponding to the initial prescription',
    }),
  ),
  date_prescribed: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  date_started_taking: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  date_stopped_taking: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  daw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the prescription should be dispensed as written and not substituted',
    }),
  ),
  dispense_quantity: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: 'Prescribing doctor ID' }),
  dosage_quantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Please note, this used to be an decimal field, you can still pass decimal value to it. Or you can pass in some formatted string if needed.',
    }),
  ),
  dosage_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  frequency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Frequency pf administration' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  indication: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  ndc: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any additional notes from the provider' }),
  ),
  number_refills: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  ),
  order_status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'One of `""`, `"Ordered"`, `"Administered during visit"`, `"Electronic eRx Sent"`, `"Phoned into Pharmacy"`, `"Faxed to Pharmacy"`, `"Paper Rx"`, `"Prescription Printed"`, `"Discontinued"`, `"Prescribed by other Dr"` or `"Over the Counter"`. If omitted in writing, default to `""`',
    }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  pharmacy_note: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  prn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If `True`, the medication should be taken when necessary',
    }),
  ),
  route: Schema.optionalKey(Schema.String.annotate({ description: 'Route of administration' })),
  rxnorm: Schema.optionalKey(
    Schema.String.annotate({ description: 'RxNorm code for the medication' }),
  ),
  signature_note: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'If present, one of `"active"` or `"inactive"`. If omitted in writing, default to `"active"`',
    }),
  ),
})

export type PatientDrug = Schema.Schema.Type<typeof PatientDrugSchema>

export const PatientFlagTypeSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates the flag type is soft-deleted and should not be used',
      readOnly: true,
    }),
  ),
  color: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Doctor who owns the flag type',
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: 'Name of the patient flag type' }),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Priority of the flag type' }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type PatientFlagType = Schema.Schema.Type<typeof PatientFlagTypeSchema>

export const PatientInterventionSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code from different code system' }),
  ),
  code_system: Schema.optionalKey(
    Schema.String.annotate({ description: 'Can be `SNOMEDCT`, `HCPCS`, `CPT`, `ICD10CM`' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  effective_time: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of intervention', readOnly: true }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  value_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code from different code system represent intervention value',
    }),
  ),
  value_code_system: Schema.optionalKey(
    Schema.String.annotate({ description: 'Can be `SNOMEDCT`, `ICD10CM`, `LOINC`' }),
  ),
  value_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of value', readOnly: true }),
  ),
})

export type PatientIntervention = Schema.Schema.Type<typeof PatientInterventionSchema>

export const PatientLabResultSetSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  date_test_performed: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date of lab test.' }),
  ),
  doctor_comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comment from the doctor on lab result.' }),
  ),
  doctor_signoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Check this box when the doctor has reviewed the lab result and taken appropriate action.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  lab_abnormal_flag: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'HL7 codified abnormal flag for the result.' }),
  ),
  lab_imported_from_ccr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Imported CCR document that contains lab results.',
      readOnly: true,
    }),
  ),
  lab_normal_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  lab_normal_range_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  lab_order_status: Schema.optionalKey(
    Schema.Literals([
      '',
      'Order Entered',
      'Discontinued',
      'In Progress',
      'Results Received',
      'Results Reviewed with Patient',
      'Paper Order',
    ]).annotate({ description: 'Status of the lab order.' }),
  ),
  lab_result_value: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  lab_result_value_as_float: Schema.optionalKey(Schema.Number.annotate({ description: '' })),
  lab_result_value_units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  loinc_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  ordering_doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  scanned_in_result: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scanned in PDF for this lab result (optional).',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type PatientLabResultSet = Schema.Schema.Type<typeof PatientLabResultSetSchema>

export const PatientMessageSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        attachment: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        doctor: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      }).annotate({ description: '' }),
    ).annotate({ description: '' }),
  ),
  body: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  subject: Schema.String.annotate({ description: '' }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type PatientMessage = Schema.Schema.Type<typeof PatientMessageSchema>

export const PatientPhysicalExamSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code from different code system' }),
  ),
  code_system: Schema.optionalKey(
    Schema.String.annotate({ description: 'Can be `SNOMEDCT`, `LOINC`' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  effective_time: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of physical exam', readOnly: true }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  value_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code from different code system represent physical exam value',
    }),
  ),
  value_code_system: Schema.optionalKey(
    Schema.String.annotate({ description: 'Can be `SNOMEDCT`, `ICD10CM`, `LOINC`' }),
  ),
  value_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of value', readOnly: true }),
  ),
})

export type PatientPhysicalExam = Schema.Schema.Type<typeof PatientPhysicalExamSchema>

export const PatientProblemSchema = Schema.Struct({
  date_changed: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  date_diagnosis: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  date_onset: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  icd_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'ICD9 or ICD10 code for the problem' }),
  ),
  icd_version: Schema.optionalKey(
    Schema.Literals(['9', '10']).annotate({
      description: 'Either `9` or `10`. If omitted in writing, default to 10.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  info_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External URL with more information about the problem, intended for patient education',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the problem' })),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any additional notes by the provider' }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  snomed_ct_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'SnoMED code for the problem' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive', 'resolved']).annotate({
      description:
        'Either `active`, `inactive` or `resolved`. If omitted in writing, default to `active`',
    }),
  ),
})

export type PatientProblem = Schema.Schema.Type<typeof PatientProblemSchema>

export const PatientRiskAssessmentSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  code_system: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  effective_time: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  value_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  value_code_system: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  value_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type PatientRiskAssessment = Schema.Schema.Type<typeof PatientRiskAssessmentSchema>

export const PatientVaccineRecordSchema = Schema.Struct({
  administered_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of `/api/offices` where the administration happened',
    }),
  ),
  administered_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of `/api/users` who performs the administration' }),
  ),
  administration_start: Schema.optionalKey(
    Schema.String.annotate({ description: 'Datetime when the administration starts' }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of vaccine administered' }),
  ),
  comments: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  completion_status: Schema.optionalKey(
    Schema.Literals(['CP', 'RE', 'NA', 'PA']).annotate({
      description:
        'Vaccination status, can be `CP`(Complete), `RE`(Refused), `NA`(Not administered), `PA`(Partially administered)',
    }),
  ),
  consent_form: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Consent form related with vaccine record',
    }),
  ),
  cpt_code: Schema.optionalKey(Schema.String.annotate({ description: 'Vaccine cpt code' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  cvx_code: Schema.String.annotate({ description: 'Vaccine cvx code' }),
  doses: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        max_age_months: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        min_age_months: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        title: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      }).annotate({ description: 'Vaccine dose ID' }),
    ).annotate({ description: 'Vaccine dose IDs received in consent form signed hook' }),
  ),
  entered_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of user who created the record', readOnly: true }),
  ),
  funding_eligibility: Schema.optionalKey(
    Schema.Literals(['V01', 'V02', 'V03', 'V04', 'V05', 'V07']).annotate({
      description: 'The funding program that should pay for a given immunization',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: '' }),
  next_dose_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date for next dose of vaccine' }),
  ),
  observed_immunity: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '' }),
  ),
  ordering_doctor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  record_source: Schema.optionalKey(
    Schema.Literals(['00', '01', '02', '03', '04', '05', '06', '07', '08']).annotate({
      description: '',
    }),
  ),
  route: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  site: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  units: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  vaccine_inventory: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of `/api/vaccine_inventories` the vaccine is from',
    }),
  ),
  vis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Related vaccine information statement',
      readOnly: true,
    }),
  ),
})

export type PatientVaccineRecord = Schema.Schema.Type<typeof PatientVaccineRecordSchema>

export const PhoneCallLogSchema = Schema.Struct({
  appointment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Appointment related with the phone call log',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this phone call log is archived or not',
      readOnly: true,
    }),
  ),
  author: Schema.optionalKey(
    Schema.String.annotate({ description: 'Author of post.', readOnly: true }),
  ),
  cash_charged: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of cash needs to be charged' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration of the phone call' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional message for the phone call' }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  scheduled_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of phone call, if `appointment` is set, this field will be set as the `scheduled_time` of that appointment',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of this log' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of phone call log' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type PhoneCallLog = Schema.Schema.Type<typeof PhoneCallLogSchema>

export const PrescriptionMessageSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  doctor: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  json_data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Data sent along with `NewRx`, `RefillRequest`, and `RefillResponses` messages. The format varies, but most likely it will contain `BenefitsCoordination` section with insurance info and `MedicationPrescribed` with medication info. `Patient`, `Pharmacy`, and `Prescriber` are also usually present.',
      readOnly: true,
    }),
  ),
  message_direction: Schema.optionalKey(
    Schema.Literals(['I', 'O']).annotate({
      description: 'Possible values are `Outgoing` and `Incoming`.',
      readOnly: true,
    }),
  ),
  message_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Message status for Incoming and Outgoing values. Success message for message_type are: `NewRx` : `Sent`, `RefillRequest` : `Received`, `RefillResponse` : `Sent`.',
      readOnly: true,
    }),
  ),
  message_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Possible values are `NewRx` for outgoing new prescriptions, `RefillRequest` for incoming refill requests, `RefillResponse` for outgoing refill responses, `Error` for incoming errors, `Status` and `Verify` for incoming status reports from Surescripts.',
    }),
  ),
  parent_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Refers to the parent message, used for refill responses and incoming error/status reports.',
      readOnly: true,
    }),
  ),
  patient: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An optional field which refers to a patient.',
    }),
  ),
  pharmacy: Schema.optionalKey(
    Schema.String.annotate({ description: 'NCPDPID allocated #ID of the Pharmacy' }),
  ),
})

export type PrescriptionMessage = Schema.Schema.Type<typeof PrescriptionMessageSchema>

export const ReminderProfileSchema = Schema.Struct({
  doctor: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Doctor who created the profile. Other doctors in the practice group may have access to their profiles',
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  reminders: Schema.Array(
    Schema.Struct({
      amount: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
      type: Schema.optionalKey(
        Schema.Literals(['email', 'sms', 'phone', 'auto_call']).annotate({
          description: 'One of `"email"`, `"sms"` or `"auto_call"`',
        }),
      ),
      unit: Schema.optionalKey(
        Schema.Literals(['minutes', 'hours', 'days', 'weeks']).annotate({
          description: 'One of `"email"`, `"sms"` or `"auto_call"`',
        }),
      ),
    }).annotate({ description: 'Array of reminders' }),
  ).annotate({ description: 'Reminders set in the profile' }),
})

export type ReminderProfile = Schema.Schema.Type<typeof ReminderProfileSchema>

export const ScannedClinicalDocumentSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`DELETE` operation will set this field to `true`',
      readOnly: true,
    }),
  ),
  date: Schema.String.annotate({ description: '' }),
  description: Schema.String.annotate({ description: '' }),
  doctor: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the doctor who owns the document',
  }),
  document: Schema.String.annotate({
    description:
      "When creating, if you receive response as 201, but this field is `null`, please send a `GET` request with the created object's ID to retrieve the updated file URL",
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  metatags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Array of tags represented as string. This should be quoted--e.g. `\'["a", "b"]\'`--since this endpoint requires `multipart/form-data` encoding',
    }),
  ),
  patient: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the patient the document concerns',
  }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type ScannedClinicalDocument = Schema.Schema.Type<typeof ScannedClinicalDocumentSchema>

export const SoapNoteCustomReportSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the doctor has soft-deleted this template, and will not use it for future appointments',
      readOnly: true,
    }),
  ),
  clinical_note_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        allowed_values: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: '' })).annotate({ description: '' }),
        ),
        archived: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates that the field has been soft-deleted by the doctor',
          }),
        ),
        clinical_note_template: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        ),
        data_type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
          }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates that a note should not be locked unless a value is provided for this field',
          }),
        ),
      }).annotate({ description: 'Array of field objects' }),
    ).annotate({ description: 'clinical note fields' }),
  ),
  doctor: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  is_onpatient: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  is_persistent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this is true, this report will be the same across all notes',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  order: Schema.optionalKey(
    Schema.Struct({
      on_complete_note: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Order of the template on complete notes',
        }),
      ),
      on_ipad: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Order of the template on iPad',
        }),
      ),
    }).annotate({ description: 'Order of templates' }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type SoapNoteCustomReport = Schema.Schema.Type<typeof SoapNoteCustomReportSchema>

export const SoapNoteLineItemFieldTypeSchema = Schema.Struct({
  allowed_values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Value option' })).annotate({
      description:
        'Value options the field type relies on if applicable, otherwise it will be an empty array',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the field has been soft-deleted by the doctor and will not be used in future notes',
    }),
  ),
  clinical_note_template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the `/api/clinical_note_templates` object that the field belongs to',
      readOnly: true,
    }),
  ),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Comment' })),
  data_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that a note should not be locked unless a value is provided for this field',
    }),
  ),
})

export type SoapNoteLineItemFieldType = Schema.Schema.Type<typeof SoapNoteLineItemFieldTypeSchema>

export const SoapNoteLineItemFieldValueSchema = Schema.Struct({
  appointment: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of appointment that the value applies to',
  }),
  clinical_note_field: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of `/api/clinical_note_field_types` object that indicates type of the value',
  }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  value: Schema.String.annotate({
    description:
      'Value of the field. Interpretation varies by field type.\n`clinical_note_field.data_type` | Value | Description\n------------------------------- | ----- | -----------\n`"Header"` | string | \n`"SubHeader"` | string |\n`"String"` | string | If field is single/multiple select field, make sure value presents in allowed values set.\n`"TwoStrings"` | string | String is seperated by `"/"`\n`"NullCheckbox"` | string | Can be `"0"`, `"1"`, `"2"`, `"0"`-`Not selected`, `"1"`-`No`, `"2"`-`Yes`\n`"Checkbox"` | string | Can be `"True"`, `"False"`\n',
  }),
}).annotate({ description: 'Values entered by doctor when charting a particular appointment' })

export type SoapNoteLineItemFieldValue = Schema.Schema.Type<typeof SoapNoteLineItemFieldValueSchema>

export const TaskSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  assigned_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of `/api/users/` who assigned the task',
      readOnly: true,
    }),
  ),
  assignee_group: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Either `assignee_user` or `assignee_group` should be set',
    }),
  ),
  assignee_user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Either `assignee_user` or `assignee_group` should be set',
    }),
  ),
  associated_items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        task: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
        type: Schema.optionalKey(
          Schema.Literals([
            'Patient',
            'Appointment',
            'Lab order',
            'Document',
            'Message',
            'Lab document',
            'Lab result',
            'Communication',
          ]).annotate({
            description:
              'Can be one of `"Appointment"`, `"Patient"`, `"Message"`, `"Document"`, `"Lab order"`',
          }),
        ),
        value: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the specified type object',
          }),
        ),
      }).annotate({ description: '' }),
    ).annotate({ description: 'Associated task items' }),
  ),
  category: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of `/api/users` who created the task',
      readOnly: true,
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.Struct({
      time: Schema.optionalKey(Schema.String.annotate({ description: 'Due date time' })),
    }).annotate({ description: 'When the task is due' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  notes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
        created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        created_by: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        task: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of `/api/tasks`' }),
        ),
        text: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      }).annotate({ description: 'Task note object' }),
    ).annotate({ description: 'Additional notes of the task' }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['10', '20', '30', '40']).annotate({
      description: 'Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)',
    }),
  ),
  status: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  title: Schema.String.annotate({ description: '' }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskCategorySchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  is_global: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates that the category is a system wide (pre-defined) category',
      readOnly: true,
    }),
  ),
  name: Schema.String.annotate({ description: '' }),
  practice_group: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type TaskCategory = Schema.Schema.Type<typeof TaskCategorySchema>

export const TaskNoteSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the task note is archived or not' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the `/api/users` who created the note',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  task: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of task this note is related with',
  }),
  text: Schema.String.annotate({ description: 'Content of the task note' }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type TaskNote = Schema.Schema.Type<typeof TaskNoteSchema>

export const TaskStatusSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: '' }),
  practice_group: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  status_category: Schema.optionalKey(
    Schema.Literals(['O', 'P', 'H', 'C']).annotate({
      description:
        'Can be one of the following `O`(open), `P`(In progress), `H`(On hold), `C`(Complete), default to `O`(Open)',
    }),
  ),
  task_category: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of `/api/task_categories`' }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type TaskStatus = Schema.Schema.Type<typeof TaskStatusSchema>

export const TaskTemplateSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  default_assignee_group: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  ),
  default_assignee_user: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  default_category: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  ),
  default_due_date_offset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Offset due date, format should follow `"[DD] [HH:[MM:]]ss[.uuuuuu]"`',
    }),
  ),
  default_note: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  default_priority: Schema.optionalKey(
    Schema.Literals(['10', '20', '30', '40']).annotate({
      description: 'Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)',
    }),
  ),
  default_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
  ),
  default_title: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: '' }),
  practice_group: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type TaskTemplate = Schema.Schema.Type<typeof TaskTemplateSchema>

export const UserProfileSchema = Schema.Struct({
  doctor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For staff members, this is their primary physician's ID. For doctors, it is their own ID.",
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  is_doctor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mutually exclusive with `is_staff`', readOnly: true }),
  ),
  is_staff: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mutually exclusive with `is_doctor`', readOnly: true }),
  ),
  permissions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Permissions the user has.', readOnly: true }),
  ),
  practice_group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
      readOnly: true,
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UserProfilesGroupSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Group is archived or not', readOnly: true }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'ID of `/api/users`' })).annotate({
      description: 'Users in this user group.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  practice_group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Practice group this user group belongs to',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})

export type UserProfilesGroup = Schema.Schema.Type<typeof UserProfilesGroupSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientAllergySchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiAllergiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientAllergySchema),
})

export const getApiAllergiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientAllergySchema),
})

export const putApiAllergiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiAllergiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiAmendmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientAmendmentSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiAmendmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientAmendmentSchema),
})

export const getApiAmendmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientAmendmentSchema),
})

export const putApiAmendmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiAmendmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiAmendmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiAppointmentProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(AppointmentProfileSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiAppointmentProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentProfileSchema),
})

export const getApiAppointmentProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentProfileSchema),
})

export const putApiAppointmentProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiAppointmentProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiAppointmentProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiAppointmentTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      profile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(AppointmentTemplateSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiAppointmentTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentTemplateSchema),
})

export const getApiAppointmentTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentTemplateSchema),
})

export const putApiAppointmentTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiAppointmentTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiAppointmentTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiAppointmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(AppointmentSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiAppointmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentSchema),
})

export const getApiAppointmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppointmentSchema),
})

export const putApiAppointmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const deleteApiAppointmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiAppointmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiBillingProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(BillingProfileSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiBillingProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingProfileSchema),
})

export const getApiCarePlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      plan_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CarePlanSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiCarePlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      plan_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CarePlanSchema),
})

export const getApiCareTeamMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CareTeamMemberSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiCareTeamMembersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CareTeamMemberSchema),
})

export const getApiClaimBillingNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(ClaimBillingNotesSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiClaimBillingNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClaimBillingNotesSchema),
})

export const getApiClaimBillingNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClaimBillingNotesSchema),
})

export const getApiClinicalNoteFieldTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(SoapNoteLineItemFieldTypeSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiClinicalNoteFieldTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoapNoteLineItemFieldTypeSchema),
})

export const getApiClinicalNoteFieldValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      clinical_note_field: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(SoapNoteLineItemFieldValueSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiClinicalNoteFieldValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clinical_note_field: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoapNoteLineItemFieldValueSchema),
})

export const getApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clinical_note_field: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoapNoteLineItemFieldValueSchema),
})

export const putApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clinical_note_field: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clinical_note_field: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      clinical_note_template: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiClinicalNoteTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(SoapNoteCustomReportSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiClinicalNoteTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoapNoteCustomReportSchema),
})

export const getApiClinicalNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(ClinicalNoteSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiClinicalNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClinicalNoteSchema),
})

export const getApiCommLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PhoneCallLogSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiCommLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhoneCallLogSchema),
})

export const getApiCommLogsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhoneCallLogSchema),
})

export const putApiCommLogsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiCommLogsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiConsentFormsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(ConsentFormSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiConsentFormsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsentFormSchema),
})

export const getApiConsentFormsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsentFormSchema),
})

export const putApiConsentFormsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiConsentFormsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const postApiConsentFormsIdApplyToAppointmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const postApiConsentFormsIdUnapplyFromAppointmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiCustomAppointmentFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CustomAppointmentFieldTypeSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiCustomAppointmentFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomAppointmentFieldTypeSchema),
})

export const getApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomAppointmentFieldTypeSchema),
})

export const putApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiCustomDemographicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CustomPatientFieldTypeSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiCustomDemographicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomPatientFieldTypeSchema),
})

export const getApiCustomDemographicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomPatientFieldTypeSchema),
})

export const putApiCustomDemographicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiCustomDemographicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiCustomInsurancePlanNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CustomInsurancePlanNameSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiCustomInsurancePlanNamesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomInsurancePlanNameSchema),
})

export const getApiCustomVitalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CustomVitalTypeSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiCustomVitalsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomVitalTypeSchema),
})

export const getApiDoctorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DoctorSchema).annotate({ description: 'result data' })),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiDoctorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DoctorSchema),
})

export const getApiDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(ScannedClinicalDocumentSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScannedClinicalDocumentSchema),
})

export const getApiDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScannedClinicalDocumentSchema),
})

export const putApiDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiEligibilityChecksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      appointment_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      query_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      query_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CoverageSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiEligibilityChecksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      appointment_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      query_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      query_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CoverageSchema),
})

export const getApiEobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(EOBObjectSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiEobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EOBObjectSchema),
})

export const getApiEobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EOBObjectSchema),
})

export const getApiFeeSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      code_type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(DoctorFeeScheduleSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiFeeSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      code_type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DoctorFeeScheduleSchema),
})

export const getApiImplantableDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(ImplantableDeviceSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiImplantableDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImplantableDeviceSchema),
})

export const getApiInsurancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      payer_type: Schema.String.annotate({ description: '' }),
      term: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(InsuranceSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiInsurancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payer_type: Schema.String.annotate({ description: '' }),
      term: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(InsuranceSchema),
})

export const getApiInventoryCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(InventoryCategorySchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiInventoryCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryCategorySchema),
})

export const getApiInventoryVaccinesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(InventoryVaccineSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiInventoryVaccinesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryVaccineSchema),
})

export const getApiInventoryVaccinesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryVaccineSchema),
})

export const getApiLabDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LabOrderDocumentSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiLabDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabOrderDocumentSchema),
})

export const getApiLabDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabOrderDocumentSchema),
})

export const putApiLabDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiLabDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiLabDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiLabOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LabOrderSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiLabOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabOrderSchema),
})

export const getApiLabOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabOrderSchema),
})

export const putApiLabOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiLabOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiLabOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiLabOrdersSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LabOrderSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiLabOrdersSummaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabOrderSchema),
})

export const getApiLabResultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LabResultSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiLabResultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabResultSchema),
})

export const getApiLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabResultSchema),
})

export const putApiLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiLabTestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LabTestSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiLabTestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabTestSchema),
})

export const getApiLabTestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabTestSchema),
})

export const putApiLabTestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiLabTestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiLabTestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiLineItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(BillingLineItemSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiLineItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingLineItemSchema),
})

export const getApiLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingLineItemSchema),
})

export const putApiLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const deleteApiLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiMedicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientDrugSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiMedicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientDrugSchema),
})

export const getApiMedicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientDrugSchema),
})

export const putApiMedicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiMedicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiMedicationsIdAppendToPharmacyNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      responsible_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      owner: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(DoctorMessageSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      responsible_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      owner: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(DoctorMessageSchema),
})

export const getApiMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      responsible_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      owner: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(DoctorMessageSchema),
})

export const putApiMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      responsible_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      owner: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const deleteApiMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      responsible_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      owner: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      responsible_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      owner: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiOfficesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(OfficeSchema).annotate({ description: 'result data' })),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiOfficesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OfficeSchema),
})

export const putApiOfficesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiOfficesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const postApiOfficesIdAddExamRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OfficeSchema),
})

export const getApiPatientCommunicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientCommunicationSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientCommunicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientCommunicationSchema),
})

export const getApiPatientCommunicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientCommunicationSchema),
})

export const putApiPatientCommunicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientCommunicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientFlagTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientFlagTypeSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientFlagTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientFlagTypeSchema),
})

export const getApiPatientFlagTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientFlagTypeSchema),
})

export const putApiPatientFlagTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientFlagTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientInterventionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientInterventionSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientInterventionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientInterventionSchema),
})

export const getApiPatientInterventionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientInterventionSchema),
})

export const putApiPatientInterventionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientInterventionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientLabResultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      ordering_doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientLabResultSetSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientLabResultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ordering_doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientLabResultSetSchema),
})

export const getApiPatientLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ordering_doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientLabResultSetSchema),
})

export const putApiPatientLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ordering_doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiPatientLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ordering_doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientLabResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ordering_doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientMessageSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientMessageSchema),
})

export const getApiPatientMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientMessageSchema),
})

export const putApiPatientMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientPaymentLogHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CashPaymentLogSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiPatientPaymentLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      office: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CashPaymentLogSchema),
})

export const getApiPatientPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(CashPaymentSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CashPaymentSchema),
})

export const getApiPatientPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CashPaymentSchema),
})

export const getApiPatientPhysicalExamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientPhysicalExamSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientPhysicalExamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientPhysicalExamSchema),
})

export const getApiPatientPhysicalExamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientPhysicalExamSchema),
})

export const putApiPatientPhysicalExamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientPhysicalExamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientRiskAssessmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientRiskAssessmentSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientRiskAssessmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientRiskAssessmentSchema),
})

export const getApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientRiskAssessmentSchema),
})

export const putApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientVaccineRecordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientVaccineRecordSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientVaccineRecordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientVaccineRecordSchema),
})

export const getApiPatientVaccineRecordsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientVaccineRecordSchema),
})

export const putApiPatientVaccineRecordsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiPatientVaccineRecordsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiPatientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientSchema),
})

export const getApiPatientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientSchema),
})

export const putApiPatientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const deleteApiPatientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiPatientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiPatientsIdCcdaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientSchema),
})

export const postApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientSchema),
})

export const deleteApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiPatientsIdQrda1Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiPatientsSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiPatientsSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientSchema),
})

export const getApiPatientsSummaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientSchema),
})

export const putApiPatientsSummaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const deleteApiPatientsSummaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiPatientsSummaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiPrescriptionMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      parent_message: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PrescriptionMessageSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiPrescriptionMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parent_message: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrescriptionMessageSchema),
})

export const getApiProblemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(PatientProblemSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiProblemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientProblemSchema),
})

export const getApiProblemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatientProblemSchema),
})

export const putApiProblemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiProblemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiProceduresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(BillingLineItemSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiProceduresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      patient: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingLineItemSchema),
})

export const getApiReminderProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(ReminderProfileSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiReminderProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReminderProfileSchema),
})

export const getApiReminderProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReminderProfileSchema),
})

export const putApiReminderProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const deleteApiReminderProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiReminderProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiSublabsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LabVendorLocationSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiSublabsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LabVendorLocationSchema),
})

export const getApiSublabsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabVendorLocationSchema),
})

export const putApiSublabsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  ),
})

export const deleteApiSublabsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  ),
})

export const patchApiSublabsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  ),
})

export const getApiTaskCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(TaskCategorySchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiTaskCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
  response: Schema.toStandardSchemaV1(TaskCategorySchema),
})

export const getApiTaskCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
  response: Schema.toStandardSchemaV1(TaskCategorySchema),
})

export const putApiTaskCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
})

export const patchApiTaskCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
})

export const getApiTaskNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      task: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(TaskNoteSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiTaskNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      task: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskNoteSchema),
})

export const getApiTaskNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      task: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskNoteSchema),
})

export const putApiTaskNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      task: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiTaskNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      task: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiTaskStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(TaskStatusSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiTaskStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
  response: Schema.toStandardSchemaV1(TaskStatusSchema),
})

export const getApiTaskStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
  response: Schema.toStandardSchemaV1(TaskStatusSchema),
})

export const putApiTaskStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
})

export const patchApiTaskStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
  ),
})

export const getApiTaskTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(TaskTemplateSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiTaskTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskTemplateSchema),
})

export const getApiTaskTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskTemplateSchema),
})

export const putApiTaskTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const patchApiTaskTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
})

export const getApiTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TaskSchema).annotate({ description: 'result data' })),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const postApiTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const getApiTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const putApiTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const patchApiTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      category: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      assignee_user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      assignee_group: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    }),
  ),
})

export const getApiTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      line_item: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(LineItemTransactionSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      line_item: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      appointment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
      since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LineItemTransactionSchema),
})

export const getApiUserGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(UserProfilesGroupSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiUserGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserProfilesGroupSchema),
})

export const getApiUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The pagination cursor value.' }),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of results to return per page.' }),
      ),
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(UserProfileSchema).annotate({ description: 'result data' }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
      previous: Schema.optionalKey(
        Schema.String.annotate({ description: 'Previous paginated page' }),
      ),
    }).annotate({ description: 'Paginated Result' }),
  ),
})

export const getApiUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: '' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      doctor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserProfileSchema),
})
