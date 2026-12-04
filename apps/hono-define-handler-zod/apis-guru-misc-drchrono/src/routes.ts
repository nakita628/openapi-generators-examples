import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppointmentSchema = z.object({
  allow_overlapping: z.boolean().meta({ description: 'Bypass overlap check.' }).exactOptional(),
  appt_is_break: z.boolean().meta({ description: '' }).exactOptional(),
  base_recurring_appointment: z
    .string()
    .meta({ description: 'ID of base appointment of a recurrign series', readOnly: true })
    .exactOptional(),
  billing_notes: z
    .array(
      z
        .object({
          appointment: z.int().meta({ description: '' }).exactOptional(),
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          created_by: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          id: z
            .int()
            .meta({ description: 'ID of the billing note', readOnly: true })
            .exactOptional(),
          text: z.string().meta({ description: 'Content of the note' }).exactOptional(),
        })
        .meta({ description: 'Structure of a billing note' }),
    )
    .meta({
      description:
        'Billing notes of the appointment. For writing, check `/api/claim_billing_notes`',
      readOnly: true,
    })
    .exactOptional(),
  billing_provider: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  billing_status: z
    .string()
    .meta({
      description:
        "Should be one of `Auto Accident Claim`, `Balance Due`, `Bill Insurance`, `Bill Secondary Insurance`, `Durable Medical Equipment Claim`, `Internal Review`, `Paid In Full`, `Settled`, `Worker's Comp Claim` or one of the custom billing status",
    })
    .exactOptional(),
  clinical_note: z
    .object({
      locked: z.boolean().meta({ description: '' }).exactOptional(),
      pdf: z.string().meta({ description: '', readOnly: true }).exactOptional(),
      updated_at: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({ description: 'Associated clinical note object' })
    .exactOptional(),
  cloned_from: z
    .int()
    .meta({
      description:
        'ID of the original appointment which this appointment cloned from. Will be null if the appointment is not cloned.',
    })
    .exactOptional(),
  color: z.string().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  custom_fields: z
    .array(
      z
        .object({
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          field_type: z.int().meta({ description: '' }).exactOptional(),
          field_value: z.string().meta({ description: '' }).exactOptional(),
          updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: 'Custom appointment fields' })
    .exactOptional(),
  custom_vitals: z
    .array(
      z
        .object({
          value: z.string().meta({ description: '' }).exactOptional(),
          vital_type: z.int().meta({ description: '' }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: 'Custom vitals associated with this appointment.' })
    .exactOptional(),
  deleted_flag: z
    .boolean()
    .meta({ description: 'Whether the appointmetn is deleted.', readOnly: true })
    .exactOptional(),
  doctor: z.int().meta({ description: 'Doctor ID' }),
  duration: z
    .int()
    .meta({
      description: 'Length of the appointment in minutes. Optional if `profile` is provided.',
    })
    .exactOptional(),
  exam_room: z
    .int()
    .meta({
      description: 'Index of the exam room that this appointment occurs in. See `/api/offices`',
    }),
  extended_updated_at: z
    .string()
    .meta({
      description:
        'The most recent update time among appointment itself, its vitals and its custom vitals',
      readOnly: true,
    })
    .exactOptional(),
  first_billed_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  icd10_codes: z
    .array(z.string().meta({ description: '' }))
    .meta({ description: '' })
    .exactOptional(),
  icd9_codes: z
    .array(z.string().meta({ description: '' }))
    .meta({ description: '' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Unique identifier. Usually numeric, but not always', readOnly: true })
    .exactOptional(),
  ins1_status: z
    .enum([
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
    ])
    .meta({ description: 'Billing status of primary insurer', readOnly: true })
    .exactOptional(),
  ins2_status: z
    .enum([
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
    ])
    .meta({ description: 'Billing status of secondary insurer', readOnly: true })
    .exactOptional(),
  is_virtual_base: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  is_walk_in: z
    .boolean()
    .meta({ description: 'Whether the appointment is a walk-in appointment' })
    .exactOptional(),
  last_billed_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  notes: z.string().meta({ description: '' }).exactOptional(),
  office: z.int().meta({ description: 'Office ID' }),
  patient: z
    .int()
    .meta({ description: "ID of this appointment's patient. Breaks have a null patient field." }),
  primary_insurance_id_number: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  primary_insurer_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  primary_insurer_payer_id: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  profile: z
    .int()
    .meta({
      description:
        'ID of an `/api/appointment_profiles` instance. The profile sets default values for `color`, `duration`, and `reason` on creation, which can be overriden by setting these values explicitly.',
    })
    .exactOptional(),
  reason: z.string().meta({ description: 'Default to `""`' }).exactOptional(),
  recurring_appointment: z
    .boolean()
    .meta({
      description: 'Whether the appointment is a recurring appointment or not',
      readOnly: true,
    })
    .exactOptional(),
  reminder_profile: z
    .string()
    .meta({
      description:
        'Write-only. ID of an `/api/reminder_profiles` instance. Set this to apply a reminder profile to the appointment. Cannot be applied to an appointment with reminders.',
    })
    .exactOptional(),
  reminders: z
    .array(
      z
        .object({
          id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
          scheduled_time: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          type: z
            .enum(['email', 'sms', 'phone', 'auto_call'])
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: 'Scheduled reminders of the appointment', readOnly: true })
    .exactOptional(),
  scheduled_time: z.string().meta({ description: 'The starting time of the appointment' }),
  secondary_insurance_id_number: z
    .string()
    .meta({ description: '', readOnly: true })
    .exactOptional(),
  secondary_insurer_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  secondary_insurer_payer_id: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        'One of ``, `Arrived`, `Checked In`, `In Room`, `Cancelled`, `Complete`, `Confirmed`, `In Session`, `No Show`, `Not Confirmed`, or `Rescheduled`. Or one of the custom statuses.',
    })
    .exactOptional(),
  status_transitions: z
    .array(
      z
        .object({
          appointment: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          datetime: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          from_status: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          to_status: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: '', readOnly: true })
    .exactOptional(),
  supervising_provider: z
    .string()
    .meta({ description: 'Supervising provider of appointment if set.', readOnly: true })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  vitals: z
    .object({
      blood_pressure_1: z.int().meta({ description: '' }).exactOptional(),
      blood_pressure_2: z.int().meta({ description: '' }).exactOptional(),
      bmi: z.string().meta({ description: '', readOnly: true }).exactOptional(),
      head_circumference: z.number().meta({ description: '' }).exactOptional(),
      head_circumference_units: z.string().meta({ description: '' }).exactOptional(),
      height: z.number().meta({ description: '' }).exactOptional(),
      height_units: z.string().meta({ description: '' }).exactOptional(),
      oxygen_saturation: z.number().meta({ description: '' }).exactOptional(),
      pain: z.string().meta({ description: '1-10 pain scale.' }).exactOptional(),
      pulse: z.int().meta({ description: 'Beats per minute.' }).exactOptional(),
      respiratory_rate: z.int().meta({ description: 'Breathes per minute.' }).exactOptional(),
      smoking_status: z
        .enum([
          'blank',
          '449868002',
          '428041000124106',
          '8517006',
          '266919005',
          '77176002',
          '266927001',
          '428071000124103',
          '428061000124105',
        ])
        .meta({ description: '' })
        .exactOptional(),
      temperature: z.number().meta({ description: '' }).exactOptional(),
      temperature_units: z.string().meta({ description: '' }).exactOptional(),
      weight: z.number().meta({ description: '' }).exactOptional(),
      weight_units: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({ description: 'Clinical vitals associated with the appointment' })
    .exactOptional(),
})

export type Appointment = z.infer<typeof AppointmentSchema>

export const AppointmentProfileSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'Indicates that the object has been soft-deleted and should not be used',
        readOnly: true,
      })
      .exactOptional(),
    color: z.string().meta({ description: '' }),
    doctor: z.int().meta({ description: '' }).exactOptional(),
    duration: z.int().meta({ description: 'Length of an appointment in minutes' }).exactOptional(),
    id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
    name: z.string().meta({ description: '' }),
    online_scheduling: z
      .boolean()
      .meta({ description: 'Whether this profile should be available for online scheduling' }),
    reason: z.string().meta({ description: '' }).exactOptional(),
    sort_order: z
      .int()
      .meta({
        description:
          "Override the usual ordering ordering of appointments in the patient's appointments page. Lower values are shown at the top",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Appointment profiles are for common kinds of appointments a doctor might have, such as "physical exam", which have a standard duration and should show up as the same color on the calendar.',
  })

export type AppointmentProfile = z.infer<typeof AppointmentProfileSchema>

export const AppointmentTemplateSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'Indicats that the object has been soft-deleted and should not be used',
        readOnly: true,
      })
      .exactOptional(),
    date_end: z.string().meta({ description: '' }).exactOptional(),
    date_start: z.string().meta({ description: '' }).exactOptional(),
    duration: z.int().meta({ description: 'Length of an appointment in minutes' }).exactOptional(),
    exam_room: z.int().meta({ description: '**1-based** index for the exam room' }),
    id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
    office: z.int().meta({ description: '' }),
    open_slots: z
      .array(
        z
          .object({
            end: z.string().meta({ description: '' }).exactOptional(),
            start: z.string().meta({ description: '' }).exactOptional(),
          })
          .meta({ description: '' }),
      )
      .meta({
        description:
          'Array of time intervals during which the template is available. Only computed if the available and verbose query parameters are passed. Note that only slots long enough to fit an appointment with the corresponding profile are included.',
      })
      .exactOptional(),
    profile: z.int().meta({ description: 'ID of the appointment profile to default to' }),
    scheduled_time: z.string().meta({ description: '' }),
    week_days: z
      .array(z.int().meta({ description: '' }))
      .meta({
        description: 'Array of integers that indicate week days (`0` = Monday, ..., `6` = Sunday)',
      }),
  })
  .meta({
    description:
      'Appointment templates are blocks of time during which a doctor usually sees appointments with the same profile. These may have a longer duration then the corresponding profile, in which case they may allow multiple appointments to be booked during that period.',
  })

export type AppointmentTemplate = z.infer<typeof AppointmentTemplateSchema>

export const BillingLineItemSchema = z.object({
  adjustment: z
    .number()
    .meta({ description: 'Adjustment from total billed', readOnly: true })
    .exactOptional(),
  allowed: z
    .number()
    .meta({ description: 'Amount allowed by insurance', readOnly: true })
    .exactOptional(),
  appointment: z.int().meta({ description: 'Appointment ID' }),
  balance_ins: z.number().meta({ description: 'Insurance balance' }).exactOptional(),
  balance_pt: z.number().meta({ description: 'Patient balance', readOnly: true }).exactOptional(),
  balance_total: z.string().meta({ description: 'Total balance', readOnly: true }).exactOptional(),
  billed: z.number().meta({ description: 'Total billed', readOnly: true }).exactOptional(),
  billing_status: z
    .enum([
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
    ])
    .meta({
      description:
        'One of `""`, `"Incomplete Information"`, `"In Process Emdeon"`, `"In Process iHCFA"`, `"In Process Gateway"`, `"Rejected Emdeon"`, `"Rejected iHCFA"`, `"Rejected Gateway"`, `"In Process Payer"`, `"Payer Acknowledged"`, `"Rejected Payer"`, `"Paid in Full"`,  `"Partially Paid"`,  `"Coordination of Benefits"`,  `"ERA Received"`,  `"ERA Denied"`',
      readOnly: true,
    })
    .exactOptional(),
  code: z.string().meta({ description: '' }),
  denied_flag: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  description: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  diagnosis_pointers: z
    .array(z.string().meta({ description: 'String representation of an integer or ICD code' }))
    .meta({ description: 'List of 4 diagnosis pointers' }),
  doctor: z.string().meta({ description: 'Doctor ID', readOnly: true }).exactOptional(),
  expected_reimbursement: z.number().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  ins1_paid: z
    .number()
    .meta({ description: "Amount paid by patient's primary insurer", readOnly: true })
    .exactOptional(),
  ins2_paid: z
    .number()
    .meta({ description: "Amount paid by patient's secondary insurer", readOnly: true })
    .exactOptional(),
  ins3_paid: z
    .number()
    .meta({ description: "Amount paid by patinet's tertiary insurer", readOnly: true })
    .exactOptional(),
  ins_total: z
    .string()
    .meta({ description: "Total amount paid by patient's insurers", readOnly: true })
    .exactOptional(),
  insurance_status: z
    .string()
    .meta({
      description: 'This corresponds to the "Status/Adj Type" from billing detail screen',
      readOnly: true,
    })
    .exactOptional(),
  modifiers: z
    .array(z.string().meta({ description: 'String representation of modifier' }))
    .meta({ description: 'List of 4 code modifiers' })
    .exactOptional(),
  paid_total: z.string().meta({ description: 'Total amount paid', readOnly: true }).exactOptional(),
  patient: z.string().meta({ description: 'Patient ID', readOnly: true }).exactOptional(),
  posted_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  price: z.number().meta({ description: 'Price of procedure' }).exactOptional(),
  procedure_type: z
    .enum(['C', 'H', 'U', 'S'])
    .meta({
      description:
        'One of `"CPT(C)"`, `"HCPCS(H)"`, `"Custom(U)"`, use 1 character identifier when using `POST`',
    }),
  pt_paid: z.number().meta({ description: 'Amount paid by patient' }).exactOptional(),
  quantity: z.number().meta({ description: '' }).exactOptional(),
  service_date: z
    .string()
    .meta({ description: 'Date on which the service was rendered', readOnly: true })
    .exactOptional(),
  units: z.string().meta({ description: 'Default to "UN"' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type BillingLineItem = z.infer<typeof BillingLineItemSchema>

export const BillingProfileSchema = z.object({
  archived: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  cpt_codes: z
    .array(
      z
        .object({
          code: z.string().meta({ description: '' }).exactOptional(),
          diagnosis_pointers_icd10: z
            .array(z.string().meta({ description: '' }))
            .meta({ description: 'ICD10 codes represented in strings' })
            .exactOptional(),
          diagnosis_pointers_icd9: z
            .array(z.string().meta({ description: '' }))
            .meta({ description: 'ICD9 codes represented in strings' })
            .exactOptional(),
          modifiers: z
            .array(z.string().meta({ description: '' }))
            .meta({ description: 'Modifiers represented in strings' })
            .exactOptional(),
          ndc_code: z
            .array(
              z
                .object({
                  ndc_package_code: z.string().meta({ description: '' }).exactOptional(),
                  quantity: z.string().meta({ description: '' }).exactOptional(),
                  units: z
                    .enum(['F2', 'GR', 'ME', 'ML', 'UN'])
                    .meta({
                      description:
                        'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'NDC code object' }),
            )
            .meta({ description: 'Array of NDC Code objects' })
            .exactOptional(),
          price: z
            .string()
            .meta({ description: 'This field is represented in string format' })
            .exactOptional(),
          quantity: z
            .string()
            .meta({ description: 'This field is represented in string format' })
            .exactOptional(),
        })
        .meta({ description: 'CPT Code object' }),
    )
    .meta({ description: 'Array of CPT Code objects', readOnly: true })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  custom_procedure_codes: z
    .array(
      z
        .object({
          code: z.string().meta({ description: '' }).exactOptional(),
          price: z
            .string()
            .meta({ description: 'This field is represented in string format' })
            .exactOptional(),
          quantity: z
            .string()
            .meta({ description: 'This field is represented in string format' })
            .exactOptional(),
        })
        .meta({ description: 'Custom procedure code object' }),
    )
    .meta({ description: 'Array of custom procedure code objects', readOnly: true })
    .exactOptional(),
  doctor: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  hcpcs_codes: z
    .array(
      z
        .object({
          code: z.string().meta({ description: '' }).exactOptional(),
          diagnosis_pointers_icd10: z
            .array(z.string().meta({ description: 'ICD Code in string format' }))
            .meta({ description: 'ICD10 codes represented in array of strings' })
            .exactOptional(),
          diagnosis_pointers_icd9: z
            .array(z.string().meta({ description: 'ICD9 Code in string format' }))
            .meta({ description: 'ICD9 codes represented in array of strings' })
            .exactOptional(),
          modifiers: z
            .array(z.string().meta({ description: 'Modifier in string format' }))
            .meta({ description: 'Modifiers represented in array of strings' })
            .exactOptional(),
          ndc_code: z
            .array(
              z
                .object({
                  ndc_package_code: z.string().meta({ description: '' }).exactOptional(),
                  quantity: z.string().meta({ description: '' }).exactOptional(),
                  units: z
                    .enum(['F2', 'GR', 'ME', 'ML', 'UN'])
                    .meta({
                      description:
                        'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'NDC code object' }),
            )
            .meta({ description: 'Array of NDC Code objects' })
            .exactOptional(),
          price: z
            .string()
            .meta({ description: 'This field is represented in string format' })
            .exactOptional(),
          quantity: z
            .string()
            .meta({ description: 'This field is represented in string format' })
            .exactOptional(),
        })
        .meta({ description: 'HCPCS code object' }),
    )
    .meta({ description: 'Array of HCPCS Code objects', readOnly: true })
    .exactOptional(),
  icd10_codes: z
    .array(z.string().meta({ description: 'ICD10 Code in string format' }))
    .meta({ description: 'ICD10 Codes represented in string format', readOnly: true })
    .exactOptional(),
  icd9_codes: z
    .array(z.string().meta({ description: 'ICD9 Code in string format' }))
    .meta({ description: 'ICD9 Codes represented in string format', readOnly: true })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type BillingProfile = z.infer<typeof BillingProfileSchema>

export const CarePlanSchema = z.object({
  appointment: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  code: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  code_system: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  description: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  instructions: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  plan_type: z
    .enum(['1', '2', '3', '4', '5', '6'])
    .meta({
      description:
        'Can be one of the following: `1`(Goal), `2`(Patient education), `3`(Patient decision aid), `4`(Patient clinical instruction), `5`(Referral to other doctor), `6`(Health concerns)',
      readOnly: true,
    })
    .exactOptional(),
  scheduled_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  title: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type CarePlan = z.infer<typeof CarePlanSchema>

export const CareTeamMemberSchema = z.object({
  appointment: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  user: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type CareTeamMember = z.infer<typeof CareTeamMemberSchema>

export const CashPaymentSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Amount of cash for this payment, cannot be zero' })
    .exactOptional(),
  appointment: z
    .int()
    .meta({ description: 'If this is absent, the apponitment will be inferred from line item' })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_by: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  line_item: z.int().meta({ description: '' }).exactOptional(),
  notes: z.string().meta({ description: '' }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  payment_method: z
    .enum([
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
    ])
    .meta({
      description:
        '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
    })
    .exactOptional(),
  payment_transaction_type: z
    .enum(['', 'REF', 'COR', 'COPAY', 'COINSR', 'OTHR'])
    .meta({
      description:
        '`"" for Credit, "REF" for Refund, "COR" for Correction, "COPAY" for Copay, "COINSR" for Coinsurance, "OTHR" for Other`',
    })
    .exactOptional(),
  posted_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  received_date: z.string().meta({ description: '' }).exactOptional(),
  trace_number: z.string().meta({ description: '' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type CashPayment = z.infer<typeof CashPaymentSchema>

export const CashPaymentLogSchema = z.object({
  action: z
    .enum(['C', 'U', 'D', 'F', 'A'])
    .meta({ description: '`C`(Create), `U`(Update), `D`(Delete), `F`(Fill), `A`(Autofill)' })
    .exactOptional(),
  amount: z.number().meta({ description: '' }).exactOptional(),
  appointment: z
    .string()
    .meta({ description: 'ID of appointment associated with the payment', readOnly: true })
    .exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'ID of user who created the payment', readOnly: true })
    .exactOptional(),
  doctor: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  payment_method: z
    .enum([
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
    ])
    .meta({
      description:
        '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
    })
    .exactOptional(),
  source: z.string().meta({ description: '' }).exactOptional(),
  updated_at: z.string().meta({ description: '' }).exactOptional(),
})

export type CashPaymentLog = z.infer<typeof CashPaymentLogSchema>

export const ClaimBillingNotesSchema = z.object({
  appointment: z.int().meta({ description: '' }),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'ID of `/users` when created the note', readOnly: true })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  text: z.string().meta({ description: '' }).exactOptional(),
})

export type ClaimBillingNotes = z.infer<typeof ClaimBillingNotesSchema>

export const ClinicalNoteSchema = z.object({
  appointment: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  archived: z.boolean().meta({ description: '' }).exactOptional(),
  clinical_note_sections: z
    .array(
      z
        .object({
          clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
          name: z.string().meta({ description: '' }).exactOptional(),
          values: z
            .array(
              z
                .object({
                  clinical_note_field: z.int().meta({ description: '' }).exactOptional(),
                  id: z.int().meta({ description: '' }).exactOptional(),
                  value: z.string().meta({ description: '' }).exactOptional(),
                })
                .meta({ description: '' }),
            )
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: '' })
    .exactOptional(),
  patient: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type ClinicalNote = z.infer<typeof ClinicalNoteSchema>

export const ConsentFormSchema = z.object({
  archived: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  assign_by_default: z
    .boolean()
    .meta({
      description: 'If true, consent form will always be automatically assigned to appointments',
    }),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  is_mandatory: z
    .boolean()
    .meta({ description: 'If true, consent form must be signed prior to appointment check in' }),
  order: z
    .int()
    .meta({
      description: 'The order of consent forms that will show in management screen',
      readOnly: true,
    })
    .exactOptional(),
  title: z.string().meta({ description: '' }),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  uri: z
    .string()
    .meta({
      description: 'Files are passed using `multipart/form-data` encoding, but returned as URLs.',
    }),
})

export type ConsentForm = z.infer<typeof ConsentFormSchema>

export const CoverageSchema = z.object({
  appointment: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  cob_level: z
    .string()
    .meta({
      description:
        'The level of insurance the eligibility check was run on. Can be one of the following: `Primary Insurance` or `Secondary Insurance`',
      readOnly: true,
    })
    .exactOptional(),
  coverage_details: z
    .string()
    .meta({
      description:
        'A variable size object containing the details of the eligibility check, if returned by the clearinghouse that ran the eligibility check',
      readOnly: true,
    })
    .exactOptional(),
  coverage_subscriber: z
    .string()
    .meta({
      description:
        'A variable size object containing subscriber information, if returned by the clearinghouse that ran the eligibility check',
      readOnly: true,
    })
    .exactOptional(),
  eligibility: z
    .string()
    .meta({
      description:
        "\nValue | Description\n--- | ----\n`'1'` | Active Coverage\n`'2'` | Active - Full Risk Capitation\n`'3'` | Active - Services Capitated\n`'4'` | Active - Services Capitated to Primary Care Physician\n`'5'` | Active - Pending Investigation\n`'6'` | Inactive\n`'7'` | Inactive - Pending Eligibility Update\n`'8'` | Inactive - Pending Investigation\n`'A'` | Co-Insurance\n`'B'` | Co-Payment\n`'C'` | Deductible\n`'CB'` | Coverage Basis\n`'D'` | Benefit Description\n`'E'` | Exclusions\n`'F'` | Limitations\n`'G'` | Out of Pocket (Stop Loss)\n`'H'` | Unlimited\n`'I'` | Non-Covered\n`'J'` | Cost Containment\n`'K'` | Reserve\n`'L'` | Primary Care Provider\n`'M'` | Pre-existing Condition\n`'MC'` | Managed Care Coordinator\n`'N'` | Services Restricted to Following Provider\n`'O'` | Not Deemed a Medical Necessity\n`'P'` | Benefit Disclaimer\n`'Q'` | Second Surgical Opinion Required\n`'R'` | Other or Additional Payor\n`'S'` | Prior Year(s) History\n`'T'` | Card(s) Reported Lost/Stolen\n`'U'` | Contact Following Entity for Eligibility or Benefit Information\n`'V'` | Cannot Process\n`'W'` | Other Source of Data\n`'X'` | Health Care Facility\n`'Y'` | Spend Down\n",
    })
    .exactOptional(),
  patient: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  payer_name: z
    .string()
    .meta({
      description:
        'The name of the payer as returned by the clearinghouse that ran the eligibility check',
    })
    .exactOptional(),
  query_date: z
    .string()
    .meta({ description: 'The time at which the request was made', readOnly: true })
    .exactOptional(),
  request_service_type: z
    .enum([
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
    ])
    .meta({
      description:
        "\nValue | Description\n--- | ----\n`'1'` | Medical Care\n`'2'` | Surgical\n`'3'` | Consultation\n`'4'` | Diagnostic X-Ray\n`'5'` | Diagnostic Lab\n`'6'` | Radiation Therapy\n`'7'` | Anesthesia\n`'8'` | Surgical Assistance\n`'9'` | Other Medical\n`'10'` | Blood Charges\n`'11'` | Used Durable Medical Equipment\n`'12'` | Durable Medical Equipment Purchase\n`'13'` | Ambulatory Service Center Facility\n`'14'` | Renal Supplies in the Home\n`'15'` | Alternate Method Dialysis\n`'16'` | Chronic Renal Disease (CRD) Equipment\n`'17'` | Pre-Admission Testing\n`'18'` | Durable Medical Equipment Rental\n`'19'` | Pneumonia Vaccine\n`'20'` | Second Surgical Opinion\n`'21'` | Third Surgical Opinion\n`'22'` | Social Work\n`'23'` | Diagnostic Dental\n`'24'` | Periodontics\n`'25'` | Restorative\n`'26'` | Endodontics\n`'27'` | Maxillofacial Prosthetics\n`'28'` | Adjunctive Dental Services\n`'30'` | Health Benefit Plan Coverage\n`'32'` | Plan Waiting Period\n`'33'` | Chiropractic\n`'34'` | Chiropractic Office Visits\n`'35'` | Dental Care\n`'36'` | Dental Crowns\n`'37'` | Dental Accident\n`'38'` | Orthodontics\n`'39'` | Prosthodontics\n`'40'` | Oral Surgery\n`'41'` | Routine (Preventive) Dental\n`'42'` | Home Health Care\n`'43'` | Home Health Prescriptions\n`'44'` | Home Health Visits\n`'45'` | Hospice\n`'46'` | Respite Care\n`'47'` | Hospital\n`'48'` | Hospital - Inpatient\n`'49'` | Hospital - Room and Board\n`'50'` | Hospital - Outpatient\n`'51'` | Hospital - Emergency Accident\n`'52'` | Hospital - Emergency Medical\n`'53'` | Hospital - Ambulatory Surgical\n`'54'` | Long Term Care\n`'55'` | Major Medical\n`'56'` | Medically Related Transportation\n`'57'` | Air Transportation\n`'58'` | Cabulance\n`'59'` | Licensed Ambulance\n`'60'` | General Benefits\n`'61'` | In-vitro Fertilization\n`'62'` | MRI/CAT Scan\n`'63'` | Donor Procedures\n`'64'` | Acupuncture\n`'65'` | Newborn Care\n`'66'` | Pathology\n`'67'` | Smoking Cessation\n`'68'` | Well Baby Care\n`'69'` | Maternity\n`'70'` | Transplants\n`'71'` | Audiology Exam\n`'72'` | Inhalation Therapy\n`'73'` | Diagnostic Medical\n`'74'` | Private Duty Nursing\n`'75'` | Prosthetic Device\n`'76'` | Dialysis\n`'77'` | Otological Exam\n`'78'` | Chemotherapy\n`'79'` | Allergy Testing\n`'80'` | Immunizations\n`'81'` | Routine Physical\n`'82'` | Family Planning\n`'83'` | Infertility\n`'84'` | Abortion\n`'85'` | AIDS\n`'86'` | Emergency Services\n`'87'` | Cancer\n`'88'` | Pharmacy\n`'89'` | Free Standing Prescription Drug\n`'90'` | Mail Order Prescription Drug\n`'91'` | Brand Name Prescription Drug\n`'92'` | Generic Prescription Drug\n`'93'` | Podiatry\n`'94'` | Podiatry - Office Visits\n`'95'` | Podiatry - Nursing Home Visits\n`'96'` | Professional (Physician)\n`'97'` | Anesthesiologist\n`'98'` | Professional (Physician) Visit - Office\n`'99'` | Professional (Physician) Visit - Inpatient\n`'A0'` | Professional (Physician) Visit - Outpatient\n`'A1'` | Professional (Physician) Visit - Nursing Home\n`'A2'` | Professional (Physician) Visit - Skilled Nursing Facility\n`'A3'` | Professional (Physician) Visit - Home\n`'A4'` | Psychiatric\n`'A5'` | Psychiatric - Room and Board\n`'A6'` | Psychotherapy\n`'A7'` | Psychiatric - Inpatient\n`'A8'` | Psychiatric - Outpatient\n`'A9'` | Rehabilitation\n`'AA'` | Rehabilitation - Room and Board\n`'AB'` | Rehabilitation - Inpatient\n`'AC'` | Rehabilitation - Outpatient\n`'AD'` | Occupational Therapy\n`'AE'` | Physical Medicine\n`'AF'` | Speech Therapy\n`'AG'` | Skilled Nursing Care\n`'AH'` | Skilled Nursing Care - Room and Board\n`'AI'` | Substance Abuse\n`'AJ'` | Alcoholism\n`'AK'` | Drug Addiction\n`'AL'` | Vision (Optometry)\n`'AM'` | Frames\n`'AN'` | Routine Exam\n`'AO'` | Lenses\n`'AQ'` | Nonmedically Necessary Physical\n`'AR'` | Experimental Drug Therapy\n`'B1'` | Burn Care\n`'B2'` | Brand Name Prescription Drug - Formulary\n`'B3'` | Brand Name Prescription Drug - Non-Formulary\n`'BA'` | Independent Medical Evaluation\n`'BB'` | Partial Hospitalization (Psychiatric)\n`'BC'` | Day Care (Psychiatric)\n`'BD'` | Cognitive Therapy\n`'BE'` | Massage Therapy\n`'BF'` | Pulmonary Rehabilitation\n`'BG'` | Cardiac Rehabilitation\n`'BH'` | Pediatric\n`'BI'` | Nursery\n`'BJ'` | Skin\n`'BK'` | Orthopedic\n`'BL'` | Cardiac\n`'BM'` | Lymphatic\n`'BN'` | Gastrointestinal\n`'BP'` | Endocrine\n`'BQ'` | Neurology\n`'BR'` | Eye\n`'BS'` | Invasive Procedures\n`'BT'` | Gynecological\n`'BU'` | Obstetrical\n`'BV'` | Obstetrical/Gynecological\n`'BW'` | Mail Order Prescription Drug: Brand Name\n`'BX'` | Mail Order Prescription Drug: Generic\n`'BY'` | Physician Visit - Office: Sick\n`'BZ'` | Physician Visit - Office: Well\n`'C1'` | Coronary Care\n`'CA'` | Private Duty Nursing - Inpatient\n`'CB'` | Private Duty Nursing - Home\n`'CC'` | Surgical Benefits - Professional (Physician)\n`'CD'` | Surgical Benefits - Facility\n`'CE'` | Mental Health Provider - Inpatient\n`'CF'` | Mental Health Provider - Outpatient\n`'CG'` | Mental Health Facility - Inpatient\n`'CH'` | Mental Health Facility - Outpatient\n`'CI'` | Substance Abuse Facility - Inpatient\n`'CJ'` | Substance Abuse Facility - Outpatient\n`'CK'` | Screening X-ray\n`'CL'` | Screening laboratory\n`'CM'` | Mammogram, High Risk Patient\n`'CN'` | Mammogram, Low Risk Patient\n`'CO'` | Flu Vaccination\n`'CP'` | Eyewear and Eyewear Accessories\n`'CQ'` | Case Management\n`'DG'` | Dermatology\n`'DM'` | Durable Medical Equipment\n`'DS'` | Diabetic Supplies\n`'GF'` | Generic Prescription Drug - Formulary\n`'GN'` | Generic Prescription Drug - Non-Formulary\n`'GY'` | Allergy\n`'IC'` | Intensive Care\n`'MH'` | Mental Health\n`'NI'` | Neonatal Intensive Care\n`'ON'` | Oncology\n`'PT'` | Physical Therapy\n`'PU'` | Pulmonary\n`'RN'` | Renal\n`'RT'` | Residential Psychiatric Treatment\n`'TC'` | Transitional Care\n`'TN'` | Transitional Nursery Care\n`'UC'` | Urgent Care\n",
    })
    .exactOptional(),
  service_type_description: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type Coverage = z.infer<typeof CoverageSchema>

export const CustomAppointmentFieldTypeSchema = z.object({
  archived: z
    .boolean()
    .meta({
      description: 'Indicates that the object has been soft-deleted and should not be used',
      readOnly: true,
    })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  field_desc: z.string().meta({ description: 'Description of the custom field' }).exactOptional(),
  field_name: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  order: z
    .int()
    .meta({ description: "displayed order in patient's demographic page", readOnly: true })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type CustomAppointmentFieldType = z.infer<typeof CustomAppointmentFieldTypeSchema>

export const CustomInsurancePlanNameSchema = z.object({
  archived: z.boolean().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z
    .string()
    .meta({
      description: 'List custom appointment fields defined by the doctor with the given ID',
      readOnly: true,
    })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  insurance_plan_name: z.string().meta({ description: 'Custom name' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  user: z
    .string()
    .meta({ description: 'User who created the custom insurance plan name', readOnly: true })
    .exactOptional(),
})

export type CustomInsurancePlanName = z.infer<typeof CustomInsurancePlanNameSchema>

export const CustomPatientFieldTypeSchema = z.object({
  allowed_values: z
    .string()
    .meta({ description: 'Allowed values if needed. Values must be separated by comma `,`' })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({
      description: 'Indicates that the object has been soft-deleted, and should not be used',
    })
    .exactOptional(),
  description: z.string().meta({ description: '' }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }),
  template_name: z
    .string()
    .meta({
      description:
        'Custom Patient Demographics with `template_name` set can be inserted into clinical notes via Form Builder. Only letters (a-z or A-Z), numbers (0-9) or underscore(_) are allowed for template name.',
    })
    .exactOptional(),
})

export type CustomPatientFieldType = z.infer<typeof CustomPatientFieldTypeSchema>

export const CustomVitalTypeSchema = z.object({
  allowed_values: z
    .array(z.string().meta({ description: '' }))
    .meta({
      description:
        "If `data_type` is `single_sel`, this is the array of values in the select's dropdown.",
    })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({ description: 'Indicates that the object has been soft-deleted and should not be used' })
    .exactOptional(),
  data_type: z
    .enum(['text', 'number', 'single_sel'])
    .meta({ description: 'One of `text`, `number`, or `single_sel`' })
    .exactOptional(),
  description: z.string().meta({ description: '' }).exactOptional(),
  doctor: z
    .string()
    .meta({ description: 'ID of the doctor who created the custom vital', readOnly: true })
    .exactOptional(),
  fraction_delimiter: z
    .string()
    .meta({
      description:
        'If `is_fraction_field` is true, this is the character separating the numerator and denominator',
    })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  is_fraction_field: z.boolean().meta({ description: '' }).exactOptional(),
  name: z.string().meta({ description: '' }).exactOptional(),
  unit: z.string().meta({ description: '' }).exactOptional(),
})

export type CustomVitalType = z.infer<typeof CustomVitalTypeSchema>

export const DoctorSchema = z.object({
  cell_phone: z.string().meta({ description: '' }).exactOptional(),
  country: z
    .enum([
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
    ])
    .meta({ description: 'Two-letter conutry code. Default is `US`' })
    .exactOptional(),
  email: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  first_name: z.string().meta({ description: '' }).exactOptional(),
  group_npi_number: z.string().meta({ description: '' }).exactOptional(),
  home_phone: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  is_account_suspended: z
    .boolean()
    .meta({ description: "Indicates the doctor's account is suspended or not" })
    .exactOptional(),
  job_title: z
    .enum([
      '',
      'Provider/Staff (Private Practice)',
      'Provider/Staff (Hospital)',
      'Patients/Interview Candidate',
      'Educator/Student',
      'API/Developer',
      'Consultant',
      'Other',
    ])
    .meta({ description: '' })
    .exactOptional(),
  last_name: z.string().meta({ description: '' }).exactOptional(),
  npi_number: z
    .string()
    .meta({ description: 'If both this field and `group_npi_number` are set, prefer this field' })
    .exactOptional(),
  office_phone: z.string().meta({ description: '' }).exactOptional(),
  practice_group: z
    .string()
    .meta({
      description:
        'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
      readOnly: true,
    })
    .exactOptional(),
  practice_group_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  profile_picture: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  specialty: z.string().meta({ description: '' }).exactOptional(),
  suffix: z.string().meta({ description: '' }).exactOptional(),
  timezone: z.string().meta({ description: '' }).exactOptional(),
  website: z.string().meta({ description: '' }).exactOptional(),
})

export type Doctor = z.infer<typeof DoctorSchema>

export const DoctorFeeScheduleSchema = z.object({
  allowed_amount: z
    .number()
    .meta({ description: 'Typical allowed amount for payer. Not used if blank.' })
    .exactOptional(),
  base_price: z.number().meta({ description: '' }).exactOptional(),
  billing_description: z.string().meta({ description: '' }).exactOptional(),
  cash_price: z.number().meta({ description: '' }).exactOptional(),
  code: z.string().meta({ description: '' }).exactOptional(),
  code_type: z
    .enum(['CPT', 'HCPCS', 'Custom', 'ICD9', 'ICD10', 'Revenue'])
    .meta({ description: '' })
    .exactOptional(),
  cpt_hcpcs_modifier1: z.string().meta({ description: '' }).exactOptional(),
  cpt_hcpcs_modifier2: z
    .enum([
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
    ])
    .meta({ description: '' })
    .exactOptional(),
  cpt_hcpcs_modifier3: z
    .enum([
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
    ])
    .meta({ description: '' })
    .exactOptional(),
  cpt_hcpcs_modifier4: z
    .enum([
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
    ])
    .meta({ description: '' })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  description: z.string().meta({ description: '' }).exactOptional(),
  doctor: z.int().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  insured_out_of_network_price: z.number().meta({ description: '' }).exactOptional(),
  insured_price: z.number().meta({ description: '' }).exactOptional(),
  ndc_code: z.string().meta({ description: '' }).exactOptional(),
  ndc_quantity: z.number().meta({ description: '' }).exactOptional(),
  ndc_units: z.enum(['F2', 'GR', 'ME', 'ML', 'UN']).meta({ description: '' }).exactOptional(),
  office: z.int().meta({ description: '' }).exactOptional(),
  payer_id: z
    .string()
    .meta({
      description:
        'Fee Schedule pricing specific to this payer, if null, then applies as default to all payers without a more specific fee schedule.',
    })
    .exactOptional(),
  picklist_category: z
    .string()
    .meta({ description: 'Optional: Category to organize the code into.' })
    .exactOptional(),
  plan_name: z.string().meta({ description: 'Name of insurance plan.' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type DoctorFeeSchedule = z.infer<typeof DoctorFeeScheduleSchema>

export const DoctorMessageSchema = z.object({
  archived: z
    .boolean()
    .meta({
      description: 'If true, indicates that the message has been soft-deleted',
      readOnly: true,
    })
    .exactOptional(),
  attachment: z
    .string()
    .meta({
      description: 'Files are passed using `multipart/form-data` encoding, but returned as URLs.',
    })
    .exactOptional(),
  doctor: z.int().meta({ description: '' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  message_notes: z
    .array(
      z
        .object({
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          created_by: z
            .string()
            .meta({ description: 'ID of `/api/users` who created the note', readOnly: true })
            .exactOptional(),
          text: z.string().meta({ description: 'Content of the note' }).exactOptional(),
        })
        .meta({ description: 'Additional note' }),
    )
    .meta({ description: 'Array of notes attached to the message' })
    .exactOptional(),
  owner: z
    .string()
    .meta({
      description:
        'ID of `/api/users` who owns the message, who may be the doctor themselves or one of their staff members',
    })
    .exactOptional(),
  patient: z
    .int()
    .meta({ description: 'ID of patient that the message concerns, if applicable' })
    .exactOptional(),
  read: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  received_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  responsible_user: z
    .string()
    .meta({
      description:
        'ID of `/api/users` who has been assigned to process the message, who may be the doctor themselves or one of their staff members',
    })
    .exactOptional(),
  starred: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  title: z.string().meta({ description: '' }),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        '\nValue | Description\n----- | -----------\n`"GP"` | Generated PDF\n`"GC"` | Generated CSV\n`"GZ"` | Generated ZIP\n`"IF"` | Incoming Fax\n`"OF"` | Outgoing Fax\n`"IL"` | Incoming Labs\n`"IR"` | Inbound Referrals\n`"OR"` | Outbound Referrals\n`"IE"` | Incoming eRx\n`"OA"` | Online Appointments\n`"PO"` | Patient Onboarding\n`"PI"` | Patient Incoming Message\n`"PM"` | Patient Outgoing Message\n`"OO"` | Demo Meeting Message\n`"OD"` | Outbound Direct Message\n`"ID"` | Inbound Direct Message\n',
    })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  workflow_step: z
    .string()
    .meta({
      description:
        'Used by doctors and their staff to keep track of what step of processing the message is in',
      readOnly: true,
    })
    .exactOptional(),
})

export type DoctorMessage = z.infer<typeof DoctorMessageSchema>

export const EOBObjectSchema = z.object({
  check_date: z
    .string()
    .meta({
      description: 'Date of check. If missing, default to the date when the request is made',
    })
    .exactOptional(),
  deposit_date: z.string().meta({ description: 'Date when EOB gets deposited.' }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  insurance_payer_id: z.string().meta({ description: '' }),
  insurance_payer_name: z.string().meta({ description: '' }),
  insurance_payer_trace_number: z.string().meta({ description: '' }),
  payment_method: z
    .enum(['', 'ACH', 'BOPCCP', 'BOPCTX', 'CHK', 'FWT', 'VPAY', 'NON'])
    .meta({
      description:
        '`""` - Unknown, `"ACH"` - Automated Clearing House (ACH), `"BOPCCP"` - Cash Concentration/Disbursement plus Addenda (CCD+) (ACH), `"BOPCTX"` - Corporate Trade Exchange (CTX) (ACH), `"CHK"` - Check, `"FWT"` - Federal Reserve Funds/Wire Transfer - Nonrepetitive, `"VPAY"` - vPayment, `"NON"` - Non-Payment Data',
    })
    .exactOptional(),
  posted_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  scanned_eob: z.string().meta({ description: '' }).exactOptional(),
  total_paid: z
    .number()
    .meta({ description: 'Total amount paid. If missing, default to 0.00' })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type EOBObject = z.infer<typeof EOBObjectSchema>

export const ImplantableDeviceSchema = z.object({
  archived: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
  brand_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  company_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  expiration_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  gmdn_pt_name: z
    .string()
    .meta({
      description:
        '"GMDN PT Name" or "SNOMED CT Description" mapped to the attribute in  the "GMDN PT Name"',
      readOnly: true,
    })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  manufacturing_date: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  procedure: z
    .string()
    .meta({ description: 'ID of `/api/procedures` object', readOnly: true })
    .exactOptional(),
  serial_number: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({ description: "One of `'active'` or `'inactive'`", readOnly: true })
    .exactOptional(),
  udi: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  version_or_model: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type ImplantableDevice = z.infer<typeof ImplantableDeviceSchema>

export const InsuranceSchema = z.object({
  payer_id: z.string().meta({ description: '' }).exactOptional(),
  payer_name: z.string().meta({ description: '' }).exactOptional(),
  state: z.string().meta({ description: '' }).exactOptional(),
})

export type Insurance = z.infer<typeof InsuranceSchema>

export const InventoryCategorySchema = z.object({
  archived: z.boolean().meta({ description: 'If the category is archived or not' }).exactOptional(),
  category_type: z
    .enum(['vaccine', 'product', 'service'])
    .meta({ description: 'Can be one of `"vaccine"`, `"product"` or `"service"`' })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: 'Name of the inventory category' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type InventoryCategory = z.infer<typeof InventoryCategorySchema>

export const InventoryVaccineSchema = z.object({
  category: z.int().meta({ description: 'ID of `/api/inventory_categories`' }).exactOptional(),
  cost: z.number().meta({ description: 'Base cost for consumables.' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  current_quantity: z
    .int()
    .meta({
      description:
        'This field can onlyu be changed by creating new patient vaccine record. Current quantity of an inventory vaccine is calculated by subtract number of records pointing to this inventory from the original quantity value.',
      readOnly: true,
    })
    .exactOptional(),
  cvx_code: z.string().meta({ description: '' }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  expiry: z.string().meta({ description: 'When will the vaccine expire' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  lot_number: z.string().meta({ description: '' }).exactOptional(),
  manufacturer: z.string().meta({ description: '' }).exactOptional(),
  manufacturer_code: z.string().meta({ description: '' }),
  name: z.string().meta({ description: '' }),
  note: z.string().meta({ description: '' }).exactOptional(),
  original_quantity: z.int().meta({ description: 'Default to zero' }).exactOptional(),
  price: z.number().meta({ description: '' }).exactOptional(),
  price_with_tax: z.number().meta({ description: '' }).exactOptional(),
  sales_tax_applicable: z
    .boolean()
    .meta({ description: 'Is sales tax applicable to this service/product? Default to false' })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive', 'archived', 'voided'])
    .meta({
      description:
        'Status of vaccine, could be one of `active`, `inactive`, `archived`, `voided`, default to `active`',
    })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  vaccination_type: z
    .string()
    .meta({ description: 'Default to `"standard vaccine"`' })
    .exactOptional(),
})

export type InventoryVaccine = z.infer<typeof InventoryVaccineSchema>

export const LabOrderSchema = z.object({
  accession_number: z.string().meta({ description: 'For external use only' }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  documents: z
    .array(z.string().meta({ description: 'ID of an associated lab document' }))
    .meta({ description: 'Associated `/lab_documents` objects', readOnly: true })
    .exactOptional(),
  icd10_codes: z
    .array(
      z
        .object({
          code: z.string().meta({ description: 'The numeric ICD-10 code' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'Short description  of the ICD-10 code', readOnly: true })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: 'ICD-10 codes of the conditions which the tests concerns.' })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  notes: z.string().meta({ description: '' }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  priority: z
    .enum(['N', 'S'])
    .meta({ description: '`"Normal"` or `"STAT"`. Default `"Normal"`' })
    .exactOptional(),
  requisition_id: z
    .string()
    .meta({
      description: 'The ID printed on the requisition PDF. Generally the same as id.',
      readOnly: true,
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Equivalent to HL7\'s ORC.5. Defaults to `"N"`.\nValue | Notes\n----- | -----\n`"N"` | not sent                                          |\n`"Q"` | queued for processing                             |\n`"A"` | `ABN (Advance Beneficiary Notice)` required       |\n`"S"` | send                                              |\n`"R"` | results received                                  |\n`"E"` | error                                             |\n',
    })
    .exactOptional(),
  sublab: z.int().meta({ description: '' }),
  timestamp: z
    .string()
    .meta({ description: 'Time at which the order was submitted. Defaults to now', readOnly: true })
    .exactOptional(),
})

export type LabOrder = z.infer<typeof LabOrderSchema>

export const LabOrderDocumentSchema = z.object({
  document: z.string().meta({ description: '' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  lab_order: z.int().meta({ description: 'ID of the order this document is associated with' }),
  timestamp: z
    .string()
    .meta({ description: 'Time at which the document was uploaded', readOnly: true })
    .exactOptional(),
  type: z
    .enum(['REQ', 'ABN', 'R-A', 'RES'])
    .meta({
      description:
        '\nValue | Notes\n----- | -----\n`"REQ"` | requisition form                                              |\n`"ABN"` | `ABN (Advance Beneficiary Notice)`                            |\n`"R-A"` | requisition form and :abbr:`ABN (Advance Beneficiary Notice)` |\n`"RES"` | lab results                                                   |\n',
    }),
})

export type LabOrderDocument = z.infer<typeof LabOrderDocumentSchema>

export const LabResultSchema = z.object({
  abnormal_status: z
    .enum(['L', 'LL', 'H', 'HH', '<', '>', 'A', 'AA', 'S', 'R', 'I', 'NEG', 'POS', 'N', ''])
    .meta({
      description:
        "\nValue | Notes\n----- | -----\n`'L'` | `'low'`\n`'LL'` | `'alert low'`\n`'H'` | `'high'`\n`'HH'` | `'alert high'`\n`'<'` | `'panic low'`\n`'>'` | `'panic high'`\n`'A'` | `'abnormal'`\n`'AA'` | `'very abnormal'`\n`'S'` | `'susceptible'`\n`'R'` | `'resistant'`\n`'I'` | `'intermediate'`\n`'NEG'` | `'negative'`\n`'POS'` | `'positive'`\n`'N'` | `'normal'`\n`''` | `'no comment'`\n",
    })
    .exactOptional(),
  comments: z.string().meta({ description: '' }).exactOptional(),
  document: z.int().meta({ description: 'ID of `/lab_documents` object for the result' }),
  group_code: z
    .string()
    .meta({ description: 'This is the code used for grouping result data.' })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  is_abnormal: z
    .string()
    .meta({ description: "If true, the result will be flagged for the doctor's attention" })
    .exactOptional(),
  lab_order: z
    .string()
    .meta({ description: 'ID of `/lab_orders` object the result belongs to', readOnly: true })
    .exactOptional(),
  lab_test: z.int().meta({ description: 'ID of `/lab_tests` object for the result' }),
  normal_range: z
    .string()
    .meta({
      description:
        'When ``value_is_numeric`` is True, this parameter must be a string of the form ``"<lower> <upper>", where both lower and upper are numerical``',
    })
    .exactOptional(),
  observation_code: z.string().meta({ description: '' }).exactOptional(),
  observation_description: z
    .string()
    .meta({ description: 'For example, ``"Blood Urea Nitrogen (BUN)"``' })
    .exactOptional(),
  specimen_received: z.string().meta({ description: '' }).exactOptional(),
  status: z
    .enum(['P', 'I', 'C', 'F', 'X'])
    .meta({
      description:
        "\nValue | Notes\n----- | -----\n`'P'` | `'preliminary'`\n`'I'` | `'pending'`\n`'C'` | `'correction'`\n`'F'` | `'final'`\n`'X'` | `'canceled'`\n",
    }),
  test_performed: z.string().meta({ description: '' }),
  unit: z.string().meta({ description: 'Unit used for the value' }).exactOptional(),
  value: z.string().meta({ description: '' }),
  value_is_numeric: z.boolean().meta({ description: 'Default to `False`' }).exactOptional(),
})

export type LabResult = z.infer<typeof LabResultSchema>

export const LabTestSchema = z.object({
  code: z.string().meta({ description: '' }).exactOptional(),
  collection_date: z
    .string()
    .meta({ description: 'The date the specimen were collected' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Short description of the ICD-10 code' })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  internal_notes: z
    .string()
    .meta({ description: 'Notes which are meant for, and read by, the labs' })
    .exactOptional(),
  lab_order: z.int().meta({ description: 'ID of associated lab order' }),
  name: z.string().meta({ description: 'Name for the test' }).exactOptional(),
  report_notes: z
    .string()
    .meta({ description: 'Notes which are not meant for labs, but are copied on the results.' })
    .exactOptional(),
  specimen_condition: z.string().meta({ description: '' }).exactOptional(),
  specimen_source: z.string().meta({ description: '' }).exactOptional(),
  specimen_total_volume: z.number().meta({ description: '' }).exactOptional(),
  status: z
    .enum(['P', 'I', 'C', 'F', 'X'])
    .meta({
      description:
        'One of `"preliminary"`, `"pending"`, `"correction"`, `"final"` or `"canceled"`. Defaults to `"preliminary"`',
    })
    .exactOptional(),
})

export type LabTest = z.infer<typeof LabTestSchema>

export const LabVendorLocationSchema = z.object({
  facility_code: z
    .string()
    .meta({ description: 'Used for identifying the lab in orders and results' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }),
  vendor_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type LabVendorLocation = z.infer<typeof LabVendorLocationSchema>

export const LineItemTransactionSchema = z.object({
  adjustment: z.number().meta({ description: 'Adjustment from total billed' }).exactOptional(),
  adjustment_group_code: z
    .enum(['', 'CO', 'OA', 'PI', 'PR'])
    .meta({ description: 'Group code for adjustment', readOnly: true })
    .exactOptional(),
  adjustment_reason: z
    .enum([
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
    ])
    .meta({ description: 'Reason for adjustment' })
    .exactOptional(),
  appointment: z.int().meta({ description: 'Appointment ID' }).exactOptional(),
  check_date: z.string().meta({ description: 'Date of check', readOnly: true }).exactOptional(),
  claim_status: z
    .enum([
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
    ])
    .meta({ description: 'Status of claim', readOnly: true })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: 'Doctor ID' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  ins_name: z
    .int()
    .meta({
      description: 'Can be one of the following, `1`(Primary Insurance), `2`(Secondary Insurance)',
    })
    .exactOptional(),
  ins_paid: z.number().meta({ description: '' }).exactOptional(),
  line_item: z.int().meta({ description: 'ID of `/api/line_item` object' }).exactOptional(),
  patient: z.int().meta({ description: '' }).exactOptional(),
  posted_date: z
    .string()
    .meta({ description: 'Date when transaction is created', readOnly: true })
    .exactOptional(),
  trace_number: z.string().meta({ description: 'Check number' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type LineItemTransaction = z.infer<typeof LineItemTransactionSchema>

export const OfficeSchema = z.object({
  address: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  archived: z
    .boolean()
    .meta({ description: 'Indicates that the object has been soft-deleted and should not be used' })
    .exactOptional(),
  city: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  country: z
    .enum([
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
    ])
    .meta({ description: 'Two-letter country code', readOnly: true })
    .exactOptional(),
  doctor: z
    .string()
    .meta({ description: 'ID of the doctor who owns the office', readOnly: true })
    .exactOptional(),
  end_time: z
    .string()
    .meta({ description: 'Truncated to the hour. Default is `24:00`' })
    .exactOptional(),
  exam_rooms: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  fax_number: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  online_scheduling: z.boolean().meta({ description: 'Default is `false`' }).exactOptional(),
  online_timeslots: z
    .array(
      z
        .object({
          day: z.int().meta({ description: '`0`(Monday), ..., `6`(Sunday)' }).exactOptional(),
          hour: z.int().meta({ description: 'From `0` to `23`' }).exactOptional(),
          minute: z.int().meta({ description: 'One of `0`, `15`, `30` or `45`' }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: 'Array of timslots' })
    .exactOptional(),
  phone_number: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  start_time: z
    .string()
    .meta({ description: 'Truncated to the hour. Default is `00:00:00`' })
    .exactOptional(),
  state: z
    .enum([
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
    ])
    .meta({ description: 'Two-letter abbreviation', readOnly: true })
    .exactOptional(),
  tax_id_number_professional: z
    .string()
    .meta({ description: 'Billing Tax ID #', readOnly: true })
    .exactOptional(),
  zip_code: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type Office = z.infer<typeof OfficeSchema>

export const PatientSchema = z.object({
  address: z.string().meta({ description: '' }).exactOptional(),
  auto_accident_insurance: z
    .object({
      auto_accident_case_number: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_claim_rep_address: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_claim_rep_city: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_claim_rep_is_insurer: z
        .boolean()
        .meta({ description: "Is the insurer's claim representative the insurer?" })
        .exactOptional(),
      auto_accident_claim_rep_name: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_claim_rep_state: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_claim_rep_zip: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_company: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_date_of_accident: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_disabled_from_date: z
        .string()
        .meta({ description: 'Patient was disabled (unable to work) from' })
        .exactOptional(),
      auto_accident_disabled_to_date: z
        .string()
        .meta({ description: 'Patient was disabled (unable to work) to' })
        .exactOptional(),
      auto_accident_had_similar_condition: z
        .boolean()
        .meta({ description: 'Has the patient had same or similar condition?' })
        .exactOptional(),
      auto_accident_is_subscriber_the_patient: z
        .boolean()
        .meta({ description: "True if the insurance policy is under patient's own name." })
        .exactOptional(),
      auto_accident_notes: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_patient_relationship_to_subscriber: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_payer_address: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_payer_city: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_payer_id: z
        .string()
        .meta({ description: 'Auto Accident Payer ID' })
        .exactOptional(),
      auto_accident_payer_state: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_payer_zip: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_policy_number: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_return_to_work_date: z
        .string()
        .meta({ description: 'If still disabled, patient should be able to return to work on' })
        .exactOptional(),
      auto_accident_significant_injury: z
        .enum(['YES', 'NO', 'N\\A'])
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_significant_injury_notes: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_similar_condition_date: z
        .string()
        .meta({ description: 'Date of same or similar condition' })
        .exactOptional(),
      auto_accident_similar_condition_notes: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_state_of_occurrence: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_still_under_care: z
        .boolean()
        .meta({ description: 'Is patient still under your care for this condition?' })
        .exactOptional(),
      auto_accident_subscriber_address: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_city: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_first_name: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_last_name: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_middle_name: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_phone_number: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_social_security: z
        .string()
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_subscriber_state: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      auto_accident_subscriber_suffix: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_subscriber_zip_code: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_treatment_duration: z.string().meta({ description: '' }).exactOptional(),
      auto_accident_will_require_therapy: z
        .boolean()
        .meta({
          description:
            'Will the patient require rehabilitation and/or occupational therapy as a result of the injuries sustained in this accident?',
        })
        .exactOptional(),
      auto_accident_will_require_therapy_rec: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({ description: '' })
    .exactOptional(),
  cell_phone: z.string().meta({ description: '' }).exactOptional(),
  chart_id: z
    .string()
    .meta({ description: 'Automatically set using first & last name if absent' })
    .exactOptional(),
  city: z.string().meta({ description: '' }).exactOptional(),
  copay: z.string().meta({ description: '' }).exactOptional(),
  custom_demographics: z
    .array(
      z
        .object({
          field_type: z
            .int()
            .meta({ description: 'ID of the `/api/custom_demographics` object' })
            .exactOptional(),
          updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          value: z.string().meta({ description: '' }).exactOptional(),
        })
        .meta({ description: 'Custom demographic values the patient has' }),
    )
    .meta({ description: '' })
    .exactOptional(),
  date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  date_of_first_appointment: z
    .string()
    .meta({ description: 'Date of first patient visit.' })
    .exactOptional(),
  date_of_last_appointment: z
    .string()
    .meta({ description: 'Date of previous patient visit' })
    .exactOptional(),
  default_pharmacy: z
    .string()
    .meta({ description: "ncpdp id of patient's default pharmacy" })
    .exactOptional(),
  disable_sms_messages: z
    .boolean()
    .meta({
      description:
        'If True, suppress SMS/Txt messages to this patient even if we have a cell phone # for them.',
    })
    .exactOptional(),
  doctor: z.int().meta({ description: '' }),
  email: z.string().meta({ description: '' }).exactOptional(),
  emergency_contact_name: z.string().meta({ description: '' }).exactOptional(),
  emergency_contact_phone: z.string().meta({ description: '' }).exactOptional(),
  emergency_contact_relation: z.string().meta({ description: '' }).exactOptional(),
  employer: z.string().meta({ description: '' }).exactOptional(),
  employer_address: z.string().meta({ description: '' }).exactOptional(),
  employer_city: z.string().meta({ description: '' }).exactOptional(),
  employer_state: z.string().meta({ description: 'Two-letter abbreviation' }).exactOptional(),
  employer_zip_code: z.string().meta({ description: '' }).exactOptional(),
  ethnicity: z
    .enum(['blank', 'hispanic', 'not_hispanic', 'declined'])
    .meta({ description: 'One of `"blank"`, `"hispanic"`, `"not_hispanic"` or `"declined"`' })
    .exactOptional(),
  first_name: z.string().meta({ description: '' }).exactOptional(),
  gender: z
    .enum(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU'])
    .meta({ description: 'One of `"Male"`, `"Female"`, or `"Other"`' }),
  home_phone: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  last_name: z.string().meta({ description: '' }).exactOptional(),
  middle_name: z.string().meta({ description: '' }).exactOptional(),
  nick_name: z
    .string()
    .meta({
      description: 'Common name for patient, should be used instead of first name if supplied.',
    })
    .exactOptional(),
  office_phone: z.string().meta({ description: '' }).exactOptional(),
  offices: z
    .array(z.int().meta({ description: '' }))
    .meta({ description: 'IDs of every office this patient has been to' })
    .exactOptional(),
  patient_flags: z
    .array(
      z
        .object({
          archived: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
          color: z.string().meta({ description: '' }).exactOptional(),
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          doctor: z.int().meta({ description: 'ID of doctor who owns the flag' }).exactOptional(),
          id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
          name: z.string().meta({ description: '' }).exactOptional(),
          priority: z.int().meta({ description: '' }).exactOptional(),
          updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        })
        .meta({ description: 'Array of patien flag type objects' }),
    )
    .meta({
      description: 'Possible patient flag type that can be attached to the patient',
      readOnly: true,
    })
    .exactOptional(),
  patient_flags_attached: z
    .array(
      z
        .object({
          archived: z.boolean().meta({ description: '', readOnly: true }).exactOptional(),
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          flag_text: z
            .string()
            .meta({ description: 'Description of the patient flag' })
            .exactOptional(),
          flag_type: z
            .int()
            .meta({ description: 'ID of the associated `/api/patient_flag_types` object' })
            .exactOptional(),
          id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
          updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        })
        .meta({ description: 'Array of patient flag objects' }),
    )
    .meta({ description: 'Patient flags attached to the patient' })
    .exactOptional(),
  patient_payment_profile: z
    .enum(['', 'Cash', 'Insurance', 'Insurance Out of Network', 'Auto Accident', "Worker's Comp"])
    .meta({
      description:
        'One of `""`, `"Cash"`, `"Insurance"`, `"Insurance Out of Network"`, `"Auto Accident"` or `"Worker\'s Comp"`.<br>**Note:** Patient must already have either `primary_insurance` or `secondary_insurance` or new `primary_insurance` or `secondary_insurance` is passed in request if `Insurance`, `Auto Accident` or `Worker\'s Comp` payment profiles are chosen.',
    })
    .exactOptional(),
  patient_photo: z.string().meta({ description: '' }).exactOptional(),
  patient_photo_date: z
    .string()
    .meta({ description: 'Cannot be passed without `patient_photo`' })
    .exactOptional(),
  patient_status: z
    .enum(['A', 'I', 'D'])
    .meta({ description: 'One of `"A"` (active), `"I"` (inactive), `"D"` (inactive-deceased)' })
    .exactOptional(),
  preferred_language: z
    .enum([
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
    ])
    .meta({ description: 'Use ISO 639 alpha-3 codes' })
    .exactOptional(),
  primary_care_physician: z
    .string()
    .meta({ description: 'Referring doctor for this patient' })
    .exactOptional(),
  primary_insurance: z
    .object({
      insurance_claim_office_number: z
        .string()
        .meta({ description: 'Insurance office phone number' })
        .exactOptional(),
      insurance_company: z.string().meta({ description: '' }).exactOptional(),
      insurance_group_name: z.string().meta({ description: '' }).exactOptional(),
      insurance_group_number: z.string().meta({ description: '' }).exactOptional(),
      insurance_id_number: z.string().meta({ description: '' }).exactOptional(),
      insurance_payer_id: z.string().meta({ description: '' }).exactOptional(),
      insurance_plan_name: z
        .string()
        .meta({ description: 'Name of insurance plan.' })
        .exactOptional(),
      insurance_plan_type: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      is_subscriber_the_patient: z
        .boolean()
        .meta({
          description: "True if the insurance policy is under patient's own name. Defaults to true",
        })
        .exactOptional(),
      patient_relationship_to_subscriber: z
        .enum([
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
        ])
        .meta({ description: 'HCFA/1500 individual relationship code' })
        .exactOptional(),
      photo_back: z
        .string()
        .meta({ description: 'Photo of back of insurance card' })
        .exactOptional(),
      photo_front: z
        .string()
        .meta({ description: 'Photo of front of insurance card' })
        .exactOptional(),
      subscriber_address: z.string().meta({ description: '' }).exactOptional(),
      subscriber_city: z.string().meta({ description: '' }).exactOptional(),
      subscriber_country: z
        .enum([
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
        ])
        .meta({ description: 'Two-letter country code' })
        .exactOptional(),
      subscriber_date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      subscriber_first_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_gender: z
        .enum(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU'])
        .meta({ description: 'One of `"Male"` or `"Female"`' })
        .exactOptional(),
      subscriber_last_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_middle_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_social_security: z.string().meta({ description: '' }).exactOptional(),
      subscriber_state: z
        .enum([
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
        ])
        .meta({ description: 'Two-letter state code' })
        .exactOptional(),
      subscriber_suffix: z.string().meta({ description: 'E.g. `"II"` or `"III"`' }).exactOptional(),
      subscriber_zip_code: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({
      description:
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
    })
    .exactOptional(),
  race: z
    .enum(['blank', 'indian', 'asian', 'black', 'hawaiian', 'white', 'other', 'declined'])
    .meta({
      description:
        'One of `"blank"`, `"indian"`, `"asian"`, `"black"`, `"hawaiian"`, `"white"` or `"declined"`',
    })
    .exactOptional(),
  referring_doctor: z
    .object({
      address: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      fax: z.string().meta({ description: 'Should follow format "xxx-xx-xxxx"' }).exactOptional(),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      middle_name: z.string().meta({ description: '' }).exactOptional(),
      npi: z.string().meta({ description: '' }).exactOptional(),
      phone: z.string().meta({ description: 'Should follow format "xxx-xx-xxxx"' }).exactOptional(),
      provider_number: z.string().meta({ description: '' }).exactOptional(),
      provider_qualifier: z
        .enum(['', '0B', '1G', 'G2'])
        .meta({
          description:
            "Can be one of following, `''`, `'0B'`(State License #), `'1G'`(Provider UPIN #), `'G2'`(Provider Commercial #)",
        })
        .exactOptional(),
      specialty: z
        .enum([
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
        ])
        .meta({
          description:
            "Can be one of following, `''`, `'Acupuncture'`, `'Advanced Practice Midwife'`, `'Aesthetic Medicine'`, `'Aesthetician'`, `'Allergist/Immunologist'`, `'Anesthesiologist'`, `'Cardiac Electrophysiologist'`, `'Cardiologist'`, `'Cardiothoracic Surgeon'`, `'Child/Adolescent Psychiatry'`, `'Chiropractor'`, `'Clinical Social Worker'`, `'Colorectal Surgeon'`, `'Correactology'`, `'Cosmetic Medicine'`, `'Counselor Mental Health'`, `'Counselor Professional'`, `'Counselor'`, `'Dentist'`, `'Diabetology'`, `'Dermatologist'`, `'Diagnostic Medical Sonographer'`, `'Dietitian, Registered'`, `'Ear-Nose-Throat Specialist (ENT)'`, `'Emergency Medicine Physician'`, `'Endocrinologist'`, `'Endodontist'`, `'Epidemiologist'`, `'Family Practitioner'`, `'Gastroenterologist'`, `'General Practice'`, `'General Surgeon'`, `'Geneticist'`, `'Geriatrician'`, `'Gerontologist'`, `'Gynecologist (no OB)'`, `'Gynegologic Oncologist'`, `'Hand Surgeon'`, `'Hematologist'`, `'Home Care'`, `'Hospice'`, `'Hospitalist'`, `'Infectious Disease Specialist'`, `'Integrative and Functional Medicine'`, `'Integrative Medicine'`, `'Internist'`, `'Interventional Radiology'`, `'Laboratory Medicine Specialist'`, `'Laser Surgery'`, `'Massage Therapist'`, `'Naturopathic Physician'`, `'Neonatologist'`, `'Nephrologist'`, `'Neurologist'`, `'Neuropsychology'`, `'Neurosurgeon'`, `'Not Actively Practicing'`, `'Nuclear Medicine Specialist'`, `'Nurse Practitioner'`, `'Nursing'`, `'Nutritionist'`, `'Obstetrician/Gynecologist'`, `'Occupational Medicine'`, `'Occupational Therapist'`, `'Oncologist'`, `'Ophthalmologist'`, `'Optometrist'`, `'Oral Surgeon'`, `'Orofacial Pain'`, `'Orthodontist'`, `'Orthopedic Surgeon'`, `'Orthotist'`, `'Other'`, `'Pain Management Specialist'`, `'Pathologist'`, `'Pediatric Dentist'`, `'Pediatric Gastroenterology'`, `'Pediatric Surgeon'`, `'Pediatrician'`, `'Perinatologist'`, `'Periodontist'`, `'Physical Medicine and Rehab Specialist'`, `'Physical Therapist'`, `'Physician Assistant'`, `'Plastic Surgeon'`, `'Podiatrist'`, `'Preventive-Aging Medicine'`, `'Preventive Medicine/Occupational-Environmental Medicine'`, `'Primary Care Physician'`, `'Prosthetist'`, `'Prosthodontist'`, `'Psychiatrist'`, `'Psychologist'`, `'Public Health Professional'`, `'Pulmonologist'`, `'Radiation Oncologist'`, `'Radiologist'`, `'Registered Nurse'`, `'Religious Nonmedical Practitioner'`, `'Reproductive Endocrinologist'`, `'Reproductive Medicine'`, `'Rheumatologist'`, `'Sleep Medicine'`, `'Speech-Language Pathologist'`, `'Sports Medicine Specialist'`, `'Urologist'`, `'Urgent Care'`, `'Vascular Surgeon'`",
        })
        .exactOptional(),
      suffix: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({ description: '' })
    .exactOptional(),
  referring_source: z.string().meta({ description: 'Referring source.' }).exactOptional(),
  responsible_party_email: z.string().meta({ description: '' }).exactOptional(),
  responsible_party_name: z.string().meta({ description: '' }).exactOptional(),
  responsible_party_phone: z.string().meta({ description: '' }).exactOptional(),
  responsible_party_relation: z.string().meta({ description: '' }).exactOptional(),
  secondary_insurance: z
    .object({
      insurance_claim_office_number: z
        .string()
        .meta({ description: 'Insurance office phone number' })
        .exactOptional(),
      insurance_company: z.string().meta({ description: '' }).exactOptional(),
      insurance_group_name: z.string().meta({ description: '' }).exactOptional(),
      insurance_group_number: z.string().meta({ description: '' }).exactOptional(),
      insurance_id_number: z.string().meta({ description: '' }).exactOptional(),
      insurance_payer_id: z.string().meta({ description: '' }).exactOptional(),
      insurance_plan_name: z
        .string()
        .meta({ description: 'Name of insurance plan.' })
        .exactOptional(),
      insurance_plan_type: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      is_subscriber_the_patient: z
        .boolean()
        .meta({
          description: "True if the insurance policy is under patient's own name. Defaults to true",
        })
        .exactOptional(),
      patient_relationship_to_subscriber: z
        .enum([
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
        ])
        .meta({ description: 'HCFA/1500 individual relationship code' })
        .exactOptional(),
      photo_back: z
        .string()
        .meta({ description: 'Photo of back of insurance card' })
        .exactOptional(),
      photo_front: z
        .string()
        .meta({ description: 'Photo of front of insurance card' })
        .exactOptional(),
      subscriber_address: z.string().meta({ description: '' }).exactOptional(),
      subscriber_city: z.string().meta({ description: '' }).exactOptional(),
      subscriber_country: z
        .enum([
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
        ])
        .meta({ description: 'Two-letter country code' })
        .exactOptional(),
      subscriber_date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      subscriber_first_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_gender: z
        .enum(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU'])
        .meta({ description: 'One of `"Male"` or `"Female"`' })
        .exactOptional(),
      subscriber_last_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_middle_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_social_security: z.string().meta({ description: '' }).exactOptional(),
      subscriber_state: z
        .enum([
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
        ])
        .meta({ description: 'Two-letter state code' })
        .exactOptional(),
      subscriber_suffix: z.string().meta({ description: 'E.g. `"II"` or `"III"`' }).exactOptional(),
      subscriber_zip_code: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({
      description:
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
    })
    .exactOptional(),
  social_security_number: z.string().meta({ description: '' }).exactOptional(),
  state: z.string().meta({ description: 'Two-letter abbreviation' }).exactOptional(),
  tertiary_insurance: z
    .object({
      insurance_claim_office_number: z
        .string()
        .meta({ description: 'Insurance office phone number' })
        .exactOptional(),
      insurance_company: z.string().meta({ description: '' }).exactOptional(),
      insurance_group_name: z.string().meta({ description: '' }).exactOptional(),
      insurance_group_number: z.string().meta({ description: '' }).exactOptional(),
      insurance_id_number: z.string().meta({ description: '' }).exactOptional(),
      insurance_payer_id: z.string().meta({ description: '' }).exactOptional(),
      insurance_plan_name: z
        .string()
        .meta({ description: 'Name of insurance plan.' })
        .exactOptional(),
      insurance_plan_type: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      is_subscriber_the_patient: z
        .boolean()
        .meta({
          description: "True if the insurance policy is under patient's own name. Defaults to true",
        })
        .exactOptional(),
      patient_relationship_to_subscriber: z
        .enum([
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
        ])
        .meta({ description: 'HCFA/1500 individual relationship code' })
        .exactOptional(),
      photo_back: z
        .string()
        .meta({ description: 'Photo of back of insurance card' })
        .exactOptional(),
      photo_front: z
        .string()
        .meta({ description: 'Photo of front of insurance card' })
        .exactOptional(),
      subscriber_address: z.string().meta({ description: '' }).exactOptional(),
      subscriber_city: z.string().meta({ description: '' }).exactOptional(),
      subscriber_country: z
        .enum([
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
        ])
        .meta({ description: 'Two-letter country code' })
        .exactOptional(),
      subscriber_date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      subscriber_first_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_gender: z
        .enum(['', 'Male', 'Female', 'Other', 'UNK', 'ASKU'])
        .meta({ description: 'One of `"Male"` or `"Female"`' })
        .exactOptional(),
      subscriber_last_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_middle_name: z.string().meta({ description: '' }).exactOptional(),
      subscriber_social_security: z.string().meta({ description: '' }).exactOptional(),
      subscriber_state: z
        .enum([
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
        ])
        .meta({ description: 'Two-letter state code' })
        .exactOptional(),
      subscriber_suffix: z.string().meta({ description: 'E.g. `"II"` or `"III"`' }).exactOptional(),
      subscriber_zip_code: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({
      description:
        '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
    })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  workers_comp_insurance: z
    .object({
      property_and_casualty_agency_claim_number: z
        .string()
        .meta({ description: '' })
        .exactOptional(),
      workers_comp_carrier_code: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_case_number: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_company: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_date_of_accident: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_group_name: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_group_number: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_notes: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_payer_address: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_payer_city: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_payer_id: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_payer_state: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      workers_comp_payer_zip: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_state_of_occurrence: z
        .enum([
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
        ])
        .meta({ description: '' })
        .exactOptional(),
      workers_comp_wcb: z.string().meta({ description: '' }).exactOptional(),
      workers_comp_wcb_rating_code: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({ description: '' })
    .exactOptional(),
  zip_code: z.string().meta({ description: '' }).exactOptional(),
})

export type Patient = z.infer<typeof PatientSchema>

export const PatientAllergySchema = z.object({
  description: z
    .string()
    .meta({ description: 'Description of the allergy, such as `"Cat hair"`' })
    .exactOptional(),
  doctor: z.int().meta({ description: 'Id of the doctor who diagnosed the allergy' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  notes: z.string().meta({ description: 'Any additional notes from the provider' }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  reaction: z
    .string()
    .meta({
      description: 'Short description of the patient\'s allergic reaction, such as `"Hives"`',
    })
    .exactOptional(),
  rxnorm: z
    .string()
    .meta({ description: 'If the allergy is a drug allergy, this is the RxNorm code of the drug' })
    .exactOptional(),
  snomed_reaction: z
    .enum([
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
    ])
    .meta({
      description:
        'SNOMED code for the reaction. For possible SnoMED codes, please see [this link from PHIN VADS](https://phinvads.cdc.gov/vads/ViewValueSet.action?id=896AABB4-5ACD-DE11-913D-0015173D1785)',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description: 'One of `"active"`, `"inactive"`. If absent in `POST`, default to `"active"`',
    })
    .exactOptional(),
})

export type PatientAllergy = z.infer<typeof PatientAllergySchema>

export const PatientAmendmentSchema = z.object({
  amendment_file: z
    .string()
    .meta({
      description: "A PDF file containing the amended information for the patient's record",
    }),
  amendment_name: z.string().meta({ description: '' }),
  appointment: z
    .int()
    .meta({
      description:
        'ID of the appointment to which the amendment applies, if any. If present, the `amendment_file` will be appended to the clinical note for this appointment.',
    })
    .exactOptional(),
  comments: z.string().meta({ description: '' }).exactOptional(),
  doctor: z.int().meta({ description: 'ID of the doctor who owns the amendment' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.int().meta({ description: 'ID of the patient to whom the amendment applies' }),
})

export type PatientAmendment = z.infer<typeof PatientAmendmentSchema>

export const PatientCommunicationSchema = z.object({
  code: z.string().meta({ description: 'Code from different code system' }).exactOptional(),
  code_system: z.string().meta({ description: 'Can be `SNOMEDCT`, `LOINC`' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  effective_time: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  value_code: z
    .string()
    .meta({ description: 'Code from different code system represent communication value' })
    .exactOptional(),
  value_code_system: z
    .string()
    .meta({ description: 'Can be `SNOMEDCT`, `ICD10CM`, `LOINC`' })
    .exactOptional(),
  value_name: z
    .string()
    .meta({ description: 'Description of value', readOnly: true })
    .exactOptional(),
})

export type PatientCommunication = z.infer<typeof PatientCommunicationSchema>

export const PatientDrugSchema = z.object({
  appointment: z
    .int()
    .meta({ description: 'Appointment ID corresponding to the initial prescription' })
    .exactOptional(),
  date_prescribed: z.string().meta({ description: '' }).exactOptional(),
  date_started_taking: z.string().meta({ description: '' }).exactOptional(),
  date_stopped_taking: z.string().meta({ description: '' }).exactOptional(),
  daw: z
    .boolean()
    .meta({
      description: 'If true, the prescription should be dispensed as written and not substituted',
    })
    .exactOptional(),
  dispense_quantity: z.number().meta({ description: '' }).exactOptional(),
  doctor: z.int().meta({ description: 'Prescribing doctor ID' }),
  dosage_quantity: z
    .string()
    .meta({
      description:
        'Please note, this used to be an decimal field, you can still pass decimal value to it. Or you can pass in some formatted string if needed.',
    })
    .exactOptional(),
  dosage_units: z.string().meta({ description: '' }).exactOptional(),
  frequency: z.string().meta({ description: 'Frequency pf administration' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  indication: z.string().meta({ description: '' }).exactOptional(),
  name: z.string().meta({ description: '' }).exactOptional(),
  ndc: z.string().meta({ description: '' }).exactOptional(),
  notes: z.string().meta({ description: 'Any additional notes from the provider' }).exactOptional(),
  number_refills: z.int().meta({ description: '' }).exactOptional(),
  order_status: z
    .enum([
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
    ])
    .meta({
      description:
        'One of `""`, `"Ordered"`, `"Administered during visit"`, `"Electronic eRx Sent"`, `"Phoned into Pharmacy"`, `"Faxed to Pharmacy"`, `"Paper Rx"`, `"Prescription Printed"`, `"Discontinued"`, `"Prescribed by other Dr"` or `"Over the Counter"`. If omitted in writing, default to `""`',
    })
    .exactOptional(),
  patient: z.int().meta({ description: '' }),
  pharmacy_note: z.string().meta({ description: '' }).exactOptional(),
  prn: z
    .boolean()
    .meta({ description: 'If `True`, the medication should be taken when necessary' })
    .exactOptional(),
  route: z.string().meta({ description: 'Route of administration' }).exactOptional(),
  rxnorm: z.string().meta({ description: 'RxNorm code for the medication' }).exactOptional(),
  signature_note: z.string().meta({ description: '' }).exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'If present, one of `"active"` or `"inactive"`. If omitted in writing, default to `"active"`',
    })
    .exactOptional(),
})

export type PatientDrug = z.infer<typeof PatientDrugSchema>

export const PatientFlagTypeSchema = z.object({
  archived: z
    .boolean()
    .meta({
      description: 'Indicates the flag type is soft-deleted and should not be used',
      readOnly: true,
    })
    .exactOptional(),
  color: z.string().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: 'Doctor who owns the flag type' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: 'Name of the patient flag type' }),
  priority: z.int().meta({ description: 'Priority of the flag type' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type PatientFlagType = z.infer<typeof PatientFlagTypeSchema>

export const PatientInterventionSchema = z.object({
  code: z.string().meta({ description: 'Code from different code system' }).exactOptional(),
  code_system: z
    .string()
    .meta({ description: 'Can be `SNOMEDCT`, `HCPCS`, `CPT`, `ICD10CM`' })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  effective_time: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Description of intervention', readOnly: true })
    .exactOptional(),
  patient: z.int().meta({ description: '' }),
  value_code: z
    .string()
    .meta({ description: 'Code from different code system represent intervention value' })
    .exactOptional(),
  value_code_system: z
    .string()
    .meta({ description: 'Can be `SNOMEDCT`, `ICD10CM`, `LOINC`' })
    .exactOptional(),
  value_name: z
    .string()
    .meta({ description: 'Description of value', readOnly: true })
    .exactOptional(),
})

export type PatientIntervention = z.infer<typeof PatientInterventionSchema>

export const PatientLabResultSetSchema = z.object({
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  date_test_performed: z.string().meta({ description: 'Date of lab test.' }).exactOptional(),
  doctor_comments: z
    .string()
    .meta({ description: 'Comment from the doctor on lab result.' })
    .exactOptional(),
  doctor_signoff: z
    .boolean()
    .meta({
      description:
        'Check this box when the doctor has reviewed the lab result and taken appropriate action.',
    })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  lab_abnormal_flag: z
    .enum([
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
    ])
    .meta({ description: 'HL7 codified abnormal flag for the result.' })
    .exactOptional(),
  lab_imported_from_ccr: z
    .string()
    .meta({ description: 'Imported CCR document that contains lab results.', readOnly: true })
    .exactOptional(),
  lab_normal_range: z.string().meta({ description: '' }).exactOptional(),
  lab_normal_range_units: z.string().meta({ description: '' }).exactOptional(),
  lab_order_status: z
    .enum([
      '',
      'Order Entered',
      'Discontinued',
      'In Progress',
      'Results Received',
      'Results Reviewed with Patient',
      'Paper Order',
    ])
    .meta({ description: 'Status of the lab order.' })
    .exactOptional(),
  lab_result_value: z.string().meta({ description: '' }).exactOptional(),
  lab_result_value_as_float: z.number().meta({ description: '' }).exactOptional(),
  lab_result_value_units: z.string().meta({ description: '' }).exactOptional(),
  loinc_code: z.string().meta({ description: '' }).exactOptional(),
  ordering_doctor: z.int().meta({ description: '' }),
  patient: z.int().meta({ description: '' }),
  scanned_in_result: z
    .string()
    .meta({ description: 'Scanned in PDF for this lab result (optional).', readOnly: true })
    .exactOptional(),
  title: z.string().meta({ description: '' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type PatientLabResultSet = z.infer<typeof PatientLabResultSetSchema>

export const PatientMessageSchema = z.object({
  attachments: z
    .array(
      z
        .object({
          attachment: z.string().meta({ description: '' }).exactOptional(),
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          doctor: z.int().meta({ description: '' }).exactOptional(),
          updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: '' })
    .exactOptional(),
  body: z.string().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  message: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  subject: z.string().meta({ description: '' }),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type PatientMessage = z.infer<typeof PatientMessageSchema>

export const PatientPhysicalExamSchema = z.object({
  code: z.string().meta({ description: 'Code from different code system' }).exactOptional(),
  code_system: z.string().meta({ description: 'Can be `SNOMEDCT`, `LOINC`' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  effective_time: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Description of physical exam', readOnly: true })
    .exactOptional(),
  patient: z.int().meta({ description: '' }),
  value_code: z
    .string()
    .meta({ description: 'Code from different code system represent physical exam value' })
    .exactOptional(),
  value_code_system: z
    .string()
    .meta({ description: 'Can be `SNOMEDCT`, `ICD10CM`, `LOINC`' })
    .exactOptional(),
  value_name: z
    .string()
    .meta({ description: 'Description of value', readOnly: true })
    .exactOptional(),
})

export type PatientPhysicalExam = z.infer<typeof PatientPhysicalExamSchema>

export const PatientProblemSchema = z.object({
  date_changed: z.string().meta({ description: '' }).exactOptional(),
  date_diagnosis: z.string().meta({ description: '' }).exactOptional(),
  date_onset: z.string().meta({ description: '' }).exactOptional(),
  description: z.string().meta({ description: '' }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  icd_code: z.string().meta({ description: 'ICD9 or ICD10 code for the problem' }).exactOptional(),
  icd_version: z
    .enum(['9', '10'])
    .meta({ description: 'Either `9` or `10`. If omitted in writing, default to 10.' })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  info_url: z
    .string()
    .meta({
      description:
        'External URL with more information about the problem, intended for patient education',
      readOnly: true,
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the problem' }).exactOptional(),
  notes: z.string().meta({ description: 'Any additional notes by the provider' }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  snomed_ct_code: z.string().meta({ description: 'SnoMED code for the problem' }).exactOptional(),
  status: z
    .enum(['active', 'inactive', 'resolved'])
    .meta({
      description:
        'Either `active`, `inactive` or `resolved`. If omitted in writing, default to `active`',
    })
    .exactOptional(),
})

export type PatientProblem = z.infer<typeof PatientProblemSchema>

export const PatientRiskAssessmentSchema = z.object({
  code: z.string().meta({ description: '' }).exactOptional(),
  code_system: z.string().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  effective_time: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  value_code: z.string().meta({ description: '' }).exactOptional(),
  value_code_system: z.string().meta({ description: '' }).exactOptional(),
  value_name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type PatientRiskAssessment = z.infer<typeof PatientRiskAssessmentSchema>

export const PatientVaccineRecordSchema = z.object({
  administered_at: z
    .int()
    .meta({ description: 'ID of `/api/offices` where the administration happened' })
    .exactOptional(),
  administered_by: z
    .string()
    .meta({ description: 'ID of `/api/users` who performs the administration' })
    .exactOptional(),
  administration_start: z
    .string()
    .meta({ description: 'Datetime when the administration starts' })
    .exactOptional(),
  amount: z.number().meta({ description: 'Amount of vaccine administered' }).exactOptional(),
  comments: z.string().meta({ description: '' }).exactOptional(),
  completion_status: z
    .enum(['CP', 'RE', 'NA', 'PA'])
    .meta({
      description:
        'Vaccination status, can be `CP`(Complete), `RE`(Refused), `NA`(Not administered), `PA`(Partially administered)',
    })
    .exactOptional(),
  consent_form: z
    .int()
    .meta({ description: 'Consent form related with vaccine record' })
    .exactOptional(),
  cpt_code: z.string().meta({ description: 'Vaccine cpt code' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  cvx_code: z.string().meta({ description: 'Vaccine cvx code' }),
  doses: z
    .array(
      z
        .object({
          id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
          max_age_months: z.int().meta({ description: '' }).exactOptional(),
          min_age_months: z.int().meta({ description: '' }).exactOptional(),
          title: z.string().meta({ description: '' }).exactOptional(),
        })
        .meta({ description: 'Vaccine dose ID' }),
    )
    .meta({ description: 'Vaccine dose IDs received in consent form signed hook' })
    .exactOptional(),
  entered_by: z
    .string()
    .meta({ description: 'ID of user who created the record', readOnly: true })
    .exactOptional(),
  funding_eligibility: z
    .enum(['V01', 'V02', 'V03', 'V04', 'V05', 'V07'])
    .meta({ description: 'The funding program that should pay for a given immunization' })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }),
  next_dose_date: z.string().meta({ description: 'Date for next dose of vaccine' }).exactOptional(),
  observed_immunity: z
    .enum([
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
    ])
    .meta({ description: '' })
    .exactOptional(),
  ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
  patient: z.int().meta({ description: '' }),
  record_source: z
    .enum(['00', '01', '02', '03', '04', '05', '06', '07', '08'])
    .meta({ description: '' })
    .exactOptional(),
  route: z.string().meta({ description: '' }).exactOptional(),
  site: z.string().meta({ description: '' }).exactOptional(),
  units: z.string().meta({ description: '' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  vaccine_inventory: z
    .int()
    .meta({ description: 'ID of `/api/vaccine_inventories` the vaccine is from' })
    .exactOptional(),
  vis: z
    .string()
    .meta({ description: 'Related vaccine information statement', readOnly: true })
    .exactOptional(),
})

export type PatientVaccineRecord = z.infer<typeof PatientVaccineRecordSchema>

export const PhoneCallLogSchema = z.object({
  appointment: z
    .int()
    .meta({ description: 'Appointment related with the phone call log' })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({ description: 'If this phone call log is archived or not', readOnly: true })
    .exactOptional(),
  author: z.string().meta({ description: 'Author of post.', readOnly: true }).exactOptional(),
  cash_charged: z
    .number()
    .meta({ description: 'Amount of cash needs to be charged' })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }),
  duration: z.int().meta({ description: 'Duration of the phone call' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'Additional message for the phone call' })
    .exactOptional(),
  patient: z.int().meta({ description: '' }),
  scheduled_time: z
    .string()
    .meta({
      description:
        'Date of phone call, if `appointment` is set, this field will be set as the `scheduled_time` of that appointment',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of this log' }).exactOptional(),
  type: z.string().meta({ description: 'Type of phone call log' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type PhoneCallLog = z.infer<typeof PhoneCallLogSchema>

export const PrescriptionMessageSchema = z.object({
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  doctor: z.int().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  json_data: z
    .string()
    .meta({
      description:
        'Data sent along with `NewRx`, `RefillRequest`, and `RefillResponses` messages. The format varies, but most likely it will contain `BenefitsCoordination` section with insurance info and `MedicationPrescribed` with medication info. `Patient`, `Pharmacy`, and `Prescriber` are also usually present.',
      readOnly: true,
    })
    .exactOptional(),
  message_direction: z
    .enum(['I', 'O'])
    .meta({ description: 'Possible values are `Outgoing` and `Incoming`.', readOnly: true })
    .exactOptional(),
  message_status: z
    .string()
    .meta({
      description:
        'Message status for Incoming and Outgoing values. Success message for message_type are: `NewRx` : `Sent`, `RefillRequest` : `Received`, `RefillResponse` : `Sent`.',
      readOnly: true,
    })
    .exactOptional(),
  message_type: z
    .string()
    .meta({
      description:
        'Possible values are `NewRx` for outgoing new prescriptions, `RefillRequest` for incoming refill requests, `RefillResponse` for outgoing refill responses, `Error` for incoming errors, `Status` and `Verify` for incoming status reports from Surescripts.',
    })
    .exactOptional(),
  parent_message: z
    .string()
    .meta({
      description:
        'Refers to the parent message, used for refill responses and incoming error/status reports.',
      readOnly: true,
    })
    .exactOptional(),
  patient: z
    .int()
    .meta({ description: 'An optional field which refers to a patient.' })
    .exactOptional(),
  pharmacy: z
    .string()
    .meta({ description: 'NCPDPID allocated #ID of the Pharmacy' })
    .exactOptional(),
})

export type PrescriptionMessage = z.infer<typeof PrescriptionMessageSchema>

export const ReminderProfileSchema = z.object({
  doctor: z
    .int()
    .meta({
      description:
        'Doctor who created the profile. Other doctors in the practice group may have access to their profiles',
    }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }).exactOptional(),
  reminders: z
    .array(
      z
        .object({
          amount: z.int().meta({ description: '' }).exactOptional(),
          type: z
            .enum(['email', 'sms', 'phone', 'auto_call'])
            .meta({ description: 'One of `"email"`, `"sms"` or `"auto_call"`' })
            .exactOptional(),
          unit: z
            .enum(['minutes', 'hours', 'days', 'weeks'])
            .meta({ description: 'One of `"email"`, `"sms"` or `"auto_call"`' })
            .exactOptional(),
        })
        .meta({ description: 'Array of reminders' }),
    )
    .meta({ description: 'Reminders set in the profile' }),
})

export type ReminderProfile = z.infer<typeof ReminderProfileSchema>

export const ScannedClinicalDocumentSchema = z.object({
  archived: z
    .boolean()
    .meta({ description: '`DELETE` operation will set this field to `true`', readOnly: true })
    .exactOptional(),
  date: z.string().meta({ description: '' }),
  description: z.string().meta({ description: '' }),
  doctor: z.int().meta({ description: 'ID of the doctor who owns the document' }),
  document: z
    .string()
    .meta({
      description:
        "When creating, if you receive response as 201, but this field is `null`, please send a `GET` request with the created object's ID to retrieve the updated file URL",
    }),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  metatags: z
    .string()
    .meta({
      description:
        'Array of tags represented as string. This should be quoted--e.g. `\'["a", "b"]\'`--since this endpoint requires `multipart/form-data` encoding',
    })
    .exactOptional(),
  patient: z.int().meta({ description: 'ID of the patient the document concerns' }),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type ScannedClinicalDocument = z.infer<typeof ScannedClinicalDocumentSchema>

export const SoapNoteCustomReportSchema = z.object({
  archived: z
    .boolean()
    .meta({
      description:
        'Indicates that the doctor has soft-deleted this template, and will not use it for future appointments',
      readOnly: true,
    })
    .exactOptional(),
  clinical_note_fields: z
    .array(
      z
        .object({
          allowed_values: z
            .array(z.string().meta({ description: '' }))
            .meta({ description: '' })
            .exactOptional(),
          archived: z
            .boolean()
            .meta({ description: 'Indicates that the field has been soft-deleted by the doctor' })
            .exactOptional(),
          clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
          data_type: z
            .string()
            .meta({
              description:
                'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
            })
            .exactOptional(),
          name: z.string().meta({ description: '' }).exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'Indicates that a note should not be locked unless a value is provided for this field',
            })
            .exactOptional(),
        })
        .meta({ description: 'Array of field objects' }),
    )
    .meta({ description: 'clinical note fields' })
    .exactOptional(),
  doctor: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  is_onpatient: z.boolean().meta({ description: '' }).exactOptional(),
  is_persistent: z
    .boolean()
    .meta({ description: 'If this is true, this report will be the same across all notes' })
    .exactOptional(),
  name: z.string().meta({ description: '' }).exactOptional(),
  order: z
    .object({
      on_complete_note: z
        .int()
        .meta({ description: 'Order of the template on complete notes' })
        .exactOptional(),
      on_ipad: z.int().meta({ description: 'Order of the template on iPad' }).exactOptional(),
    })
    .meta({ description: 'Order of templates' })
    .exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type SoapNoteCustomReport = z.infer<typeof SoapNoteCustomReportSchema>

export const SoapNoteLineItemFieldTypeSchema = z.object({
  allowed_values: z
    .array(z.string().meta({ description: 'Value option' }))
    .meta({
      description:
        'Value options the field type relies on if applicable, otherwise it will be an empty array',
    })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({
      description:
        'Indicates that the field has been soft-deleted by the doctor and will not be used in future notes',
    })
    .exactOptional(),
  clinical_note_template: z
    .string()
    .meta({
      description: 'ID of the `/api/clinical_note_templates` object that the field belongs to',
      readOnly: true,
    })
    .exactOptional(),
  comment: z.string().meta({ description: 'Comment' }).exactOptional(),
  data_type: z
    .string()
    .meta({
      description:
        'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
    })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }).exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'Indicates that a note should not be locked unless a value is provided for this field',
    })
    .exactOptional(),
})

export type SoapNoteLineItemFieldType = z.infer<typeof SoapNoteLineItemFieldTypeSchema>

export const SoapNoteLineItemFieldValueSchema = z
  .object({
    appointment: z.int().meta({ description: 'ID of appointment that the value applies to' }),
    clinical_note_field: z
      .int()
      .meta({
        description:
          'ID of `/api/clinical_note_field_types` object that indicates type of the value',
      }),
    created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
    updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value of the field. Interpretation varies by field type.\n`clinical_note_field.data_type` | Value | Description\n------------------------------- | ----- | -----------\n`"Header"` | string | \n`"SubHeader"` | string |\n`"String"` | string | If field is single/multiple select field, make sure value presents in allowed values set.\n`"TwoStrings"` | string | String is seperated by `"/"`\n`"NullCheckbox"` | string | Can be `"0"`, `"1"`, `"2"`, `"0"`-`Not selected`, `"1"`-`No`, `"2"`-`Yes`\n`"Checkbox"` | string | Can be `"True"`, `"False"`\n',
      }),
  })
  .meta({ description: 'Values entered by doctor when charting a particular appointment' })

export type SoapNoteLineItemFieldValue = z.infer<typeof SoapNoteLineItemFieldValueSchema>

export const TaskSchema = z.object({
  archived: z.boolean().meta({ description: '' }).exactOptional(),
  assigned_by: z
    .string()
    .meta({ description: 'ID of `/api/users/` who assigned the task', readOnly: true })
    .exactOptional(),
  assignee_group: z
    .int()
    .meta({ description: 'Either `assignee_user` or `assignee_group` should be set' })
    .exactOptional(),
  assignee_user: z
    .string()
    .meta({ description: 'Either `assignee_user` or `assignee_group` should be set' })
    .exactOptional(),
  associated_items: z
    .array(
      z
        .object({
          task: z.int().meta({ description: '' }).exactOptional(),
          type: z
            .enum([
              'Patient',
              'Appointment',
              'Lab order',
              'Document',
              'Message',
              'Lab document',
              'Lab result',
              'Communication',
            ])
            .meta({
              description:
                'Can be one of `"Appointment"`, `"Patient"`, `"Message"`, `"Document"`, `"Lab order"`',
            })
            .exactOptional(),
          value: z.int().meta({ description: 'ID of the specified type object' }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .meta({ description: 'Associated task items' })
    .exactOptional(),
  category: z.int().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'ID of `/api/users` who created the task', readOnly: true })
    .exactOptional(),
  due_date: z
    .object({ time: z.string().meta({ description: 'Due date time' }).exactOptional() })
    .meta({ description: 'When the task is due' })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  notes: z
    .array(
      z
        .object({
          archived: z.boolean().meta({ description: '' }).exactOptional(),
          created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          created_by: z.string().meta({ description: '', readOnly: true }).exactOptional(),
          id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
          task: z.int().meta({ description: 'ID of `/api/tasks`' }).exactOptional(),
          text: z.string().meta({ description: '' }).exactOptional(),
          updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        })
        .meta({ description: 'Task note object' }),
    )
    .meta({ description: 'Additional notes of the task' })
    .exactOptional(),
  priority: z
    .enum(['10', '20', '30', '40'])
    .meta({ description: 'Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)' })
    .exactOptional(),
  status: z.int().meta({ description: '' }),
  title: z.string().meta({ description: '' }),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const TaskCategorySchema = z.object({
  archived: z.boolean().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  is_global: z
    .string()
    .meta({
      description: 'Indicates that the category is a system wide (pre-defined) category',
      readOnly: true,
    })
    .exactOptional(),
  name: z.string().meta({ description: '' }),
  practice_group: z.int().meta({ description: '' }),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type TaskCategory = z.infer<typeof TaskCategorySchema>

export const TaskNoteSchema = z.object({
  archived: z
    .boolean()
    .meta({ description: 'If the task note is archived or not' })
    .exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'ID of the `/api/users` who created the note', readOnly: true })
    .exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  task: z.int().meta({ description: 'ID of task this note is related with' }),
  text: z.string().meta({ description: 'Content of the task note' }),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type TaskNote = z.infer<typeof TaskNoteSchema>

export const TaskStatusSchema = z.object({
  archived: z.boolean().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }),
  practice_group: z.int().meta({ description: '' }),
  status_category: z
    .enum(['O', 'P', 'H', 'C'])
    .meta({
      description:
        'Can be one of the following `O`(open), `P`(In progress), `H`(On hold), `C`(Complete), default to `O`(Open)',
    })
    .exactOptional(),
  task_category: z.int().meta({ description: 'ID of `/api/task_categories`' }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const TaskTemplateSchema = z.object({
  archived: z.boolean().meta({ description: '' }).exactOptional(),
  created_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  default_assignee_group: z.int().meta({ description: '' }).exactOptional(),
  default_assignee_user: z.string().meta({ description: '' }).exactOptional(),
  default_category: z.int().meta({ description: '' }).exactOptional(),
  default_due_date_offset: z
    .string()
    .meta({ description: 'Offset due date, format should follow `"[DD] [HH:[MM:]]ss[.uuuuuu]"`' })
    .exactOptional(),
  default_note: z.string().meta({ description: '' }).exactOptional(),
  default_priority: z
    .enum(['10', '20', '30', '40'])
    .meta({ description: 'Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)' })
    .exactOptional(),
  default_status: z.int().meta({ description: '' }).exactOptional(),
  default_title: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: '' }),
  practice_group: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  updated_at: z.string().meta({ description: '', readOnly: true }).exactOptional(),
})

export type TaskTemplate = z.infer<typeof TaskTemplateSchema>

export const UserProfileSchema = z.object({
  doctor: z
    .string()
    .meta({
      description:
        "For staff members, this is their primary physician's ID. For doctors, it is their own ID.",
      readOnly: true,
    })
    .exactOptional(),
  id: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  is_doctor: z
    .string()
    .meta({ description: 'Mutually exclusive with `is_staff`', readOnly: true })
    .exactOptional(),
  is_staff: z
    .string()
    .meta({ description: 'Mutually exclusive with `is_doctor`', readOnly: true })
    .exactOptional(),
  permissions: z
    .string()
    .meta({ description: 'Permissions the user has.', readOnly: true })
    .exactOptional(),
  practice_group: z
    .string()
    .meta({
      description:
        'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
      readOnly: true,
    })
    .exactOptional(),
  username: z.string().meta({ description: '' }).exactOptional(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserProfilesGroupSchema = z.object({
  archived: z
    .boolean()
    .meta({ description: 'Group is archived or not', readOnly: true })
    .exactOptional(),
  created_at: z.string().meta({ description: '' }).exactOptional(),
  id: z.int().meta({ description: '', readOnly: true }).exactOptional(),
  members: z
    .array(z.string().meta({ description: 'ID of `/api/users`' }))
    .meta({ description: 'Users in this user group.', readOnly: true })
    .exactOptional(),
  name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  practice_group: z
    .string()
    .meta({ description: 'Practice group this user group belongs to', readOnly: true })
    .exactOptional(),
  updated_at: z.string().meta({ description: '' }).exactOptional(),
})

export type UserProfilesGroup = z.infer<typeof UserProfilesGroupSchema>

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
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientAllergySchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiAllergiesHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientAllergySchema,
})

export const getApiAllergiesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientAllergySchema,
})

export const putApiAllergiesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiAllergiesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiAmendmentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientAmendmentSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiAmendmentsHandler = defineHandler({
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientAmendmentSchema,
})

export const getApiAmendmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientAmendmentSchema,
})

export const putApiAmendmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiAmendmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiAmendmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiAppointmentProfilesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(AppointmentProfileSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiAppointmentProfilesHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: AppointmentProfileSchema,
})

export const getApiAppointmentProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: AppointmentProfileSchema,
})

export const putApiAppointmentProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiAppointmentProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiAppointmentProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiAppointmentTemplatesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    profile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(AppointmentTemplateSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiAppointmentTemplatesHandler = defineHandler({
  query: z.object({
    profile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: AppointmentTemplateSchema,
})

export const getApiAppointmentTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    profile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: AppointmentTemplateSchema,
})

export const putApiAppointmentTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    profile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiAppointmentTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    profile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiAppointmentTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    profile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiAppointmentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    status: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(AppointmentSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiAppointmentsHandler = defineHandler({
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: AppointmentSchema,
})

export const getApiAppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: AppointmentSchema,
})

export const putApiAppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const deleteApiAppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiAppointmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiBillingProfilesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(BillingProfileSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiBillingProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: BillingProfileSchema,
})

export const getApiCarePlansHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    plan_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(CarePlanSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiCarePlansIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    plan_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CarePlanSchema,
})

export const getApiCareTeamMembersHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(CareTeamMemberSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiCareTeamMembersIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CareTeamMemberSchema,
})

export const getApiClaimBillingNotesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(ClaimBillingNotesSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiClaimBillingNotesHandler = defineHandler({
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ClaimBillingNotesSchema,
})

export const getApiClaimBillingNotesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ClaimBillingNotesSchema,
})

export const getApiClinicalNoteFieldTypesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(SoapNoteLineItemFieldTypeSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiClinicalNoteFieldTypesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: SoapNoteLineItemFieldTypeSchema,
})

export const getApiClinicalNoteFieldValuesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    clinical_note_field: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(SoapNoteLineItemFieldValueSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiClinicalNoteFieldValuesHandler = defineHandler({
  query: z.object({
    clinical_note_field: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: SoapNoteLineItemFieldValueSchema,
})

export const getApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    clinical_note_field: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: SoapNoteLineItemFieldValueSchema,
})

export const putApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    clinical_note_field: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    clinical_note_field: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    clinical_note_template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiClinicalNoteTemplatesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(SoapNoteCustomReportSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiClinicalNoteTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: SoapNoteCustomReportSchema,
})

export const getApiClinicalNotesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(ClinicalNoteSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiClinicalNotesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_range: z.string().meta({ description: '' }).exactOptional(),
    date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: ClinicalNoteSchema,
})

export const getApiCommLogsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PhoneCallLogSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiCommLogsHandler = defineHandler({
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PhoneCallLogSchema,
})

export const getApiCommLogsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PhoneCallLogSchema,
})

export const putApiCommLogsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiCommLogsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiConsentFormsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(ConsentFormSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiConsentFormsHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ConsentFormSchema,
})

export const getApiConsentFormsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ConsentFormSchema,
})

export const putApiConsentFormsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiConsentFormsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const postApiConsentFormsIdApplyToAppointmentHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const postApiConsentFormsIdUnapplyFromAppointmentHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiCustomAppointmentFieldsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(CustomAppointmentFieldTypeSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiCustomAppointmentFieldsHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CustomAppointmentFieldTypeSchema,
})

export const getApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CustomAppointmentFieldTypeSchema,
})

export const putApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiCustomDemographicsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(CustomPatientFieldTypeSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiCustomDemographicsHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CustomPatientFieldTypeSchema,
})

export const getApiCustomDemographicsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CustomPatientFieldTypeSchema,
})

export const putApiCustomDemographicsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiCustomDemographicsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiCustomInsurancePlanNamesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(CustomInsurancePlanNameSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiCustomInsurancePlanNamesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CustomInsurancePlanNameSchema,
})

export const getApiCustomVitalsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(CustomVitalTypeSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiCustomVitalsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CustomVitalTypeSchema,
})

export const getApiDoctorsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(DoctorSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiDoctorsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: DoctorSchema,
})

export const getApiDocumentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(ScannedClinicalDocumentSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiDocumentsHandler = defineHandler({
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ScannedClinicalDocumentSchema,
})

export const getApiDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ScannedClinicalDocumentSchema,
})

export const putApiDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiEligibilityChecksHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    appointment_date: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    query_date_range: z.string().meta({ description: '' }).exactOptional(),
    appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
    query_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(CoverageSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiEligibilityChecksIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    appointment_date: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    query_date_range: z.string().meta({ description: '' }).exactOptional(),
    appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
    query_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CoverageSchema,
})

export const getApiEobsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(EOBObjectSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiEobsHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: EOBObjectSchema,
})

export const getApiEobsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: EOBObjectSchema,
})

export const getApiFeeSchedulesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    code: z.string().meta({ description: '' }).exactOptional(),
    code_type: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    payer_id: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(DoctorFeeScheduleSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiFeeSchedulesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    code: z.string().meta({ description: '' }).exactOptional(),
    code_type: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    payer_id: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: DoctorFeeScheduleSchema,
})

export const getApiImplantableDevicesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    mu_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    mu_date_range: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(ImplantableDeviceSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiImplantableDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    mu_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    mu_date_range: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ImplantableDeviceSchema,
})

export const getApiInsurancesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    payer_type: z.string().meta({ description: '' }),
    term: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(InsuranceSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiInsurancesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    payer_type: z.string().meta({ description: '' }),
    term: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: InsuranceSchema,
})

export const getApiInventoryCategoriesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(InventoryCategorySchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiInventoryCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: InventoryCategorySchema,
})

export const getApiInventoryVaccinesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    status: z.string().meta({ description: '' }).exactOptional(),
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(InventoryVaccineSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiInventoryVaccinesHandler = defineHandler({
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: InventoryVaccineSchema,
})

export const getApiInventoryVaccinesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z.string().meta({ description: '' }).exactOptional(),
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: InventoryVaccineSchema,
})

export const getApiLabDocumentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LabOrderDocumentSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiLabDocumentsHandler = defineHandler({
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabOrderDocumentSchema,
})

export const getApiLabDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabOrderDocumentSchema,
})

export const putApiLabDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiLabDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiLabDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiLabOrdersHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LabOrderSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiLabOrdersHandler = defineHandler({
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabOrderSchema,
})

export const getApiLabOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabOrderSchema,
})

export const putApiLabOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiLabOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiLabOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiLabOrdersSummaryHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LabOrderSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiLabOrdersSummaryIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabOrderSchema,
})

export const getApiLabResultsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LabResultSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiLabResultsHandler = defineHandler({
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabResultSchema,
})

export const getApiLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabResultSchema,
})

export const putApiLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiLabTestsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LabTestSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiLabTestsHandler = defineHandler({
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabTestSchema,
})

export const getApiLabTestsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LabTestSchema,
})

export const putApiLabTestsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiLabTestsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiLabTestsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiLineItemsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(BillingLineItemSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiLineItemsHandler = defineHandler({
  query: z.object({
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: BillingLineItemSchema,
})

export const getApiLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: BillingLineItemSchema,
})

export const putApiLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const deleteApiLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiMedicationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientDrugSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiMedicationsHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientDrugSchema,
})

export const getApiMedicationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientDrugSchema,
})

export const putApiMedicationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiMedicationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiMedicationsIdAppendToPharmacyNoteHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiMessagesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    responsible_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    updated_since: z.string().meta({ description: '' }).exactOptional(),
    received_since: z.string().meta({ description: '' }).exactOptional(),
    owner: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    type: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(DoctorMessageSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiMessagesHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    responsible_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    updated_since: z.string().meta({ description: '' }).exactOptional(),
    received_since: z.string().meta({ description: '' }).exactOptional(),
    owner: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    type: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: DoctorMessageSchema,
})

export const getApiMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    responsible_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    updated_since: z.string().meta({ description: '' }).exactOptional(),
    received_since: z.string().meta({ description: '' }).exactOptional(),
    owner: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    type: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: DoctorMessageSchema,
})

export const putApiMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    responsible_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    updated_since: z.string().meta({ description: '' }).exactOptional(),
    received_since: z.string().meta({ description: '' }).exactOptional(),
    owner: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    type: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const deleteApiMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    responsible_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    updated_since: z.string().meta({ description: '' }).exactOptional(),
    received_since: z.string().meta({ description: '' }).exactOptional(),
    owner: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    type: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    responsible_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    updated_since: z.string().meta({ description: '' }).exactOptional(),
    received_since: z.string().meta({ description: '' }).exactOptional(),
    owner: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    type: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiOfficesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(OfficeSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiOfficesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: OfficeSchema,
})

export const putApiOfficesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiOfficesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const postApiOfficesIdAddExamRoomHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: OfficeSchema,
})

export const getApiPatientCommunicationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(PatientCommunicationSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientCommunicationsHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientCommunicationSchema,
})

export const getApiPatientCommunicationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientCommunicationSchema,
})

export const putApiPatientCommunicationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientCommunicationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientFlagTypesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientFlagTypeSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientFlagTypesHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientFlagTypeSchema,
})

export const getApiPatientFlagTypesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientFlagTypeSchema,
})

export const putApiPatientFlagTypesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientFlagTypesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientInterventionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientInterventionSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientInterventionsHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientInterventionSchema,
})

export const getApiPatientInterventionsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientInterventionSchema,
})

export const putApiPatientInterventionsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientInterventionsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientLabResultsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    ordering_doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientLabResultSetSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientLabResultsHandler = defineHandler({
  query: z.object({
    ordering_doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientLabResultSetSchema,
})

export const getApiPatientLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    ordering_doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientLabResultSetSchema,
})

export const putApiPatientLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    ordering_doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiPatientLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    ordering_doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientLabResultsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    ordering_doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientMessagesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientMessageSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientMessagesHandler = defineHandler({
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientMessageSchema,
})

export const getApiPatientMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientMessageSchema,
})

export const putApiPatientMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientPaymentLogHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(CashPaymentLogSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiPatientPaymentLogIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    office: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CashPaymentLogSchema,
})

export const getApiPatientPaymentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(CashPaymentSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientPaymentsHandler = defineHandler({
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CashPaymentSchema,
})

export const getApiPatientPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: CashPaymentSchema,
})

export const getApiPatientPhysicalExamsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientPhysicalExamSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientPhysicalExamsHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientPhysicalExamSchema,
})

export const getApiPatientPhysicalExamsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientPhysicalExamSchema,
})

export const putApiPatientPhysicalExamsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientPhysicalExamsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientRiskAssessmentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(PatientRiskAssessmentSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientRiskAssessmentsHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientRiskAssessmentSchema,
})

export const getApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientRiskAssessmentSchema,
})

export const putApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientVaccineRecordsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z
        .array(PatientVaccineRecordSchema)
        .meta({ description: 'result data' })
        .exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientVaccineRecordsHandler = defineHandler({
  query: z.object({
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientVaccineRecordSchema,
})

export const getApiPatientVaccineRecordsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientVaccineRecordSchema,
})

export const putApiPatientVaccineRecordsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiPatientVaccineRecordsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    cvx_code: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiPatientsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientsHandler = defineHandler({
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: PatientSchema,
})

export const getApiPatientsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: PatientSchema,
})

export const putApiPatientsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const deleteApiPatientsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiPatientsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiPatientsIdCcdaHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: PatientSchema,
})

export const postApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: PatientSchema,
})

export const deleteApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiPatientsIdQrda1Handler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    preferred_language: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    race: z.string().meta({ description: '' }).exactOptional(),
    chart_id: z.string().meta({ description: '' }).exactOptional(),
    email: z.string().meta({ description: '' }).exactOptional(),
    ethnicity: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiPatientsSummaryHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiPatientsSummaryHandler = defineHandler({
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: PatientSchema,
})

export const getApiPatientsSummaryIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: PatientSchema,
})

export const putApiPatientsSummaryIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const deleteApiPatientsSummaryIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiPatientsSummaryIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    first_name: z.string().meta({ description: '' }).exactOptional(),
    last_name: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    gender: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    date_of_birth: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiPrescriptionMessagesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    parent_message: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PrescriptionMessageSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiPrescriptionMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    parent_message: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PrescriptionMessageSchema,
})

export const getApiProblemsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(PatientProblemSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiProblemsHandler = defineHandler({
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientProblemSchema,
})

export const getApiProblemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: PatientProblemSchema,
})

export const putApiProblemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiProblemsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiProceduresHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    mu_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    mu_date_range: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(BillingLineItemSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiProceduresIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    mu_date: z.string().meta({ description: '' }).exactOptional(),
    patient: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    mu_date_range: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    service_date: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: BillingLineItemSchema,
})

export const getApiReminderProfilesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(ReminderProfileSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiReminderProfilesHandler = defineHandler({
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ReminderProfileSchema,
})

export const getApiReminderProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: ReminderProfileSchema,
})

export const putApiReminderProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const deleteApiReminderProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiReminderProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiSublabsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LabVendorLocationSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiSublabsHandler = defineHandler({ response: LabVendorLocationSchema })

export const getApiSublabsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
  }),
  response: LabVendorLocationSchema,
})

export const putApiSublabsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
  }),
})

export const deleteApiSublabsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
  }),
})

export const patchApiSublabsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
  }),
})

export const getApiTaskCategoriesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(TaskCategorySchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiTaskCategoriesHandler = defineHandler({
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
  response: TaskCategorySchema,
})

export const getApiTaskCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
  response: TaskCategorySchema,
})

export const putApiTaskCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
})

export const patchApiTaskCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
})

export const getApiTaskNotesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    task: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(TaskNoteSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiTaskNotesHandler = defineHandler({
  query: z.object({
    task: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: TaskNoteSchema,
})

export const getApiTaskNotesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    task: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: TaskNoteSchema,
})

export const putApiTaskNotesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    task: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiTaskNotesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    task: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiTaskStatusesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(TaskStatusSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiTaskStatusesHandler = defineHandler({
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
  response: TaskStatusSchema,
})

export const getApiTaskStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
  response: TaskStatusSchema,
})

export const putApiTaskStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
})

export const patchApiTaskStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({ since: z.string().meta({ description: '' }).exactOptional() }),
})

export const getApiTaskTemplatesHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(TaskTemplateSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiTaskTemplatesHandler = defineHandler({
  query: z.object({
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: TaskTemplateSchema,
})

export const getApiTaskTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: TaskTemplateSchema,
})

export const putApiTaskTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const patchApiTaskTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const getApiTasksHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_date: z.string().meta({ description: '' }).exactOptional(),
    due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    due_at_since: z.string().meta({ description: '' }).exactOptional(),
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_range: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: z
    .object({
      data: z.array(TaskSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const postApiTasksHandler = defineHandler({
  query: z.object({
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_date: z.string().meta({ description: '' }).exactOptional(),
    due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    due_at_since: z.string().meta({ description: '' }).exactOptional(),
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_range: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: TaskSchema,
})

export const getApiTasksIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_date: z.string().meta({ description: '' }).exactOptional(),
    due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    due_at_since: z.string().meta({ description: '' }).exactOptional(),
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_range: z.string().meta({ description: '' }).exactOptional(),
  }),
  response: TaskSchema,
})

export const putApiTasksIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_date: z.string().meta({ description: '' }).exactOptional(),
    due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    due_at_since: z.string().meta({ description: '' }).exactOptional(),
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_range: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const patchApiTasksIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_date: z.string().meta({ description: '' }).exactOptional(),
    due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    due_at_since: z.string().meta({ description: '' }).exactOptional(),
    assignee_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    assignee_group: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    due_at_range: z.string().meta({ description: '' }).exactOptional(),
  }),
})

export const getApiTransactionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    line_item: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(LineItemTransactionSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    line_item: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    posted_date: z.string().meta({ description: '' }).exactOptional(),
    appointment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
    since: z.string().meta({ description: '' }).exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: LineItemTransactionSchema,
})

export const getApiUserGroupsHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(UserProfilesGroupSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiUserGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: UserProfilesGroupSchema,
})

export const getApiUsersHandler = defineHandler({
  query: z.object({
    cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of results to return per page.' })
      .exactOptional(),
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(UserProfileSchema).meta({ description: 'result data' }).exactOptional(),
      next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
      previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
    })
    .meta({ description: 'Paginated Result' }),
})

export const getApiUsersIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: '' }) }),
  query: z.object({
    doctor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '' })
      .exactOptional(),
  }),
  response: UserProfileSchema,
})
