import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppointmentSchema = type({
  'allow_overlapping?': type('boolean').describe('Bypass overlap check.'),
  'appt_is_break?': type('boolean').describe(''),
  'base_recurring_appointment?': type('string').describe(
    'ID of base appointment of a recurrign series',
  ),
  'billing_notes?': type(
    type({
      'appointment?': type('number.integer').describe(''),
      'created_at?': type('string').describe(''),
      'created_by?': type('string').describe(''),
      'id?': type('number.integer').describe('ID of the billing note'),
      'text?': type('string').describe('Content of the note'),
    }).describe('Structure of a billing note'),
  )
    .array()
    .describe('Billing notes of the appointment. For writing, check `/api/claim_billing_notes`'),
  'billing_provider?': type('string').describe(''),
  'billing_status?': type('string').describe(
    "Should be one of `Auto Accident Claim`, `Balance Due`, `Bill Insurance`, `Bill Secondary Insurance`, `Durable Medical Equipment Claim`, `Internal Review`, `Paid In Full`, `Settled`, `Worker's Comp Claim` or one of the custom billing status",
  ),
  'clinical_note?': type({
    'locked?': type('boolean').describe(''),
    'pdf?': type('string').describe(''),
    'updated_at?': type('string').describe(''),
  }).describe('Associated clinical note object'),
  'cloned_from?': type('number.integer').describe(
    'ID of the original appointment which this appointment cloned from. Will be null if the appointment is not cloned.',
  ),
  'color?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  'custom_fields?': type(
    type({
      'created_at?': type('string').describe(''),
      'field_type?': type('number.integer').describe(''),
      'field_value?': type('string').describe(''),
      'updated_at?': type('string').describe(''),
    }).describe(''),
  )
    .array()
    .describe('Custom appointment fields'),
  'custom_vitals?': type(
    type({
      'value?': type('string').describe(''),
      'vital_type?': type('number.integer').describe(''),
    }).describe(''),
  )
    .array()
    .describe('Custom vitals associated with this appointment.'),
  'deleted_flag?': type('boolean').describe('Whether the appointmetn is deleted.'),
  doctor: type('number.integer').describe('Doctor ID'),
  'duration?': type('number.integer').describe(
    'Length of the appointment in minutes. Optional if `profile` is provided.',
  ),
  exam_room: type('number.integer').describe(
    'Index of the exam room that this appointment occurs in. See `/api/offices`',
  ),
  'extended_updated_at?': type('string').describe(
    'The most recent update time among appointment itself, its vitals and its custom vitals',
  ),
  'first_billed_date?': type('string').describe(''),
  'icd10_codes?': type(type('string').describe('')).array().describe(''),
  'icd9_codes?': type(type('string').describe('')).array().describe(''),
  'id?': type('string').describe('Unique identifier. Usually numeric, but not always'),
  'ins1_status?': type
    .enumerated(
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
    )
    .describe('Billing status of primary insurer'),
  'ins2_status?': type
    .enumerated(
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
    )
    .describe('Billing status of secondary insurer'),
  'is_virtual_base?': type('boolean').describe(''),
  'is_walk_in?': type('boolean').describe('Whether the appointment is a walk-in appointment'),
  'last_billed_date?': type('string').describe(''),
  'notes?': type('string').describe(''),
  office: type('number.integer').describe('Office ID'),
  patient: type('number.integer').describe(
    "ID of this appointment's patient. Breaks have a null patient field.",
  ),
  'primary_insurance_id_number?': type('string').describe(''),
  'primary_insurer_name?': type('string').describe(''),
  'primary_insurer_payer_id?': type('string').describe(''),
  'profile?': type('number.integer').describe(
    'ID of an `/api/appointment_profiles` instance. The profile sets default values for `color`, `duration`, and `reason` on creation, which can be overriden by setting these values explicitly.',
  ),
  'reason?': type('string').describe('Default to `""`'),
  'recurring_appointment?': type('boolean').describe(
    'Whether the appointment is a recurring appointment or not',
  ),
  'reminder_profile?': type('string').describe(
    'Write-only. ID of an `/api/reminder_profiles` instance. Set this to apply a reminder profile to the appointment. Cannot be applied to an appointment with reminders.',
  ),
  'reminders?': type(
    type({
      'id?': type('number.integer').describe(''),
      'scheduled_time?': type('string').describe(''),
      'type?': type("'email' | 'sms' | 'phone' | 'auto_call'").describe(''),
    }).describe(''),
  )
    .array()
    .describe('Scheduled reminders of the appointment'),
  scheduled_time: type('string').describe('The starting time of the appointment'),
  'secondary_insurance_id_number?': type('string').describe(''),
  'secondary_insurer_name?': type('string').describe(''),
  'secondary_insurer_payer_id?': type('string').describe(''),
  'status?': type(
    "'' | 'Arrived' | 'Checked In' | 'Checked In Online' | 'In Room' | 'In Session' | 'Complete' | 'Confirmed' | 'Not Confirmed' | 'Rescheduled' | 'Cancelled' | 'No Show'",
  ).describe(
    'One of ``, `Arrived`, `Checked In`, `In Room`, `Cancelled`, `Complete`, `Confirmed`, `In Session`, `No Show`, `Not Confirmed`, or `Rescheduled`. Or one of the custom statuses.',
  ),
  'status_transitions?': type(
    type({
      'appointment?': type('string').describe(''),
      'datetime?': type('string').describe(''),
      'from_status?': type('string').describe(''),
      'to_status?': type('string').describe(''),
    }).describe(''),
  )
    .array()
    .describe(''),
  'supervising_provider?': type('string').describe('Supervising provider of appointment if set.'),
  'updated_at?': type('string').describe(''),
  'vitals?': type({
    'blood_pressure_1?': type('number.integer').describe(''),
    'blood_pressure_2?': type('number.integer').describe(''),
    'bmi?': type('string').describe(''),
    'head_circumference?': type('number').describe(''),
    'head_circumference_units?': type('string').describe(''),
    'height?': type('number').describe(''),
    'height_units?': type('string').describe(''),
    'oxygen_saturation?': type('number').describe(''),
    'pain?': type('string').describe('1-10 pain scale.'),
    'pulse?': type('number.integer').describe('Beats per minute.'),
    'respiratory_rate?': type('number.integer').describe('Breathes per minute.'),
    'smoking_status?': type(
      "'blank' | '449868002' | '428041000124106' | '8517006' | '266919005' | '77176002' | '266927001' | '428071000124103' | '428061000124105'",
    ).describe(''),
    'temperature?': type('number').describe(''),
    'temperature_units?': type('string').describe(''),
    'weight?': type('number').describe(''),
    'weight_units?': type('string').describe(''),
  }).describe('Clinical vitals associated with the appointment'),
})

export type Appointment = typeof AppointmentSchema.infer

export const AppointmentProfileSchema = type({
  'archived?': type('boolean').describe(
    'Indicates that the object has been soft-deleted and should not be used',
  ),
  color: type('string').describe(''),
  'doctor?': type('number.integer').describe(''),
  'duration?': type('number.integer').describe('Length of an appointment in minutes'),
  'id?': type('number.integer').describe(''),
  name: type('string').describe(''),
  online_scheduling: type('boolean').describe(
    'Whether this profile should be available for online scheduling',
  ),
  'reason?': type('string').describe(''),
  'sort_order?': type('number.integer').describe(
    "Override the usual ordering ordering of appointments in the patient's appointments page. Lower values are shown at the top",
  ),
}).describe(
  'Appointment profiles are for common kinds of appointments a doctor might have, such as "physical exam", which have a standard duration and should show up as the same color on the calendar.',
)

export type AppointmentProfile = typeof AppointmentProfileSchema.infer

export const AppointmentTemplateSchema = type({
  'archived?': type('boolean').describe(
    'Indicats that the object has been soft-deleted and should not be used',
  ),
  'date_end?': type('string').describe(''),
  'date_start?': type('string').describe(''),
  'duration?': type('number.integer').describe('Length of an appointment in minutes'),
  exam_room: type('number.integer').describe('**1-based** index for the exam room'),
  'id?': type('number.integer').describe(''),
  office: type('number.integer').describe(''),
  'open_slots?': type(
    type({ 'end?': type('string').describe(''), 'start?': type('string').describe('') }).describe(
      '',
    ),
  )
    .array()
    .describe(
      'Array of time intervals during which the template is available. Only computed if the available and verbose query parameters are passed. Note that only slots long enough to fit an appointment with the corresponding profile are included.',
    ),
  profile: type('number.integer').describe('ID of the appointment profile to default to'),
  scheduled_time: type('string').describe(''),
  week_days: type(type('number.integer').describe(''))
    .array()
    .describe('Array of integers that indicate week days (`0` = Monday, ..., `6` = Sunday)'),
}).describe(
  'Appointment templates are blocks of time during which a doctor usually sees appointments with the same profile. These may have a longer duration then the corresponding profile, in which case they may allow multiple appointments to be booked during that period.',
)

export type AppointmentTemplate = typeof AppointmentTemplateSchema.infer

export const BillingLineItemSchema = type({
  'adjustment?': type('number').describe('Adjustment from total billed'),
  'allowed?': type('number').describe('Amount allowed by insurance'),
  appointment: type('number.integer').describe('Appointment ID'),
  'balance_ins?': type('number').describe('Insurance balance'),
  'balance_pt?': type('number').describe('Patient balance'),
  'balance_total?': type('string').describe('Total balance'),
  'billed?': type('number').describe('Total billed'),
  'billing_status?': type
    .enumerated(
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
    )
    .describe(
      'One of `""`, `"Incomplete Information"`, `"In Process Emdeon"`, `"In Process iHCFA"`, `"In Process Gateway"`, `"Rejected Emdeon"`, `"Rejected iHCFA"`, `"Rejected Gateway"`, `"In Process Payer"`, `"Payer Acknowledged"`, `"Rejected Payer"`, `"Paid in Full"`,  `"Partially Paid"`,  `"Coordination of Benefits"`,  `"ERA Received"`,  `"ERA Denied"`',
    ),
  code: type('string').describe(''),
  'denied_flag?': type('boolean').describe(''),
  'description?': type('string').describe(''),
  diagnosis_pointers: type(
    type('string').describe('String representation of an integer or ICD code'),
  )
    .array()
    .describe('List of 4 diagnosis pointers'),
  'doctor?': type('string').describe('Doctor ID'),
  'expected_reimbursement?': type('number').describe(''),
  'id?': type('number.integer').describe(''),
  'ins1_paid?': type('number').describe("Amount paid by patient's primary insurer"),
  'ins2_paid?': type('number').describe("Amount paid by patient's secondary insurer"),
  'ins3_paid?': type('number').describe("Amount paid by patinet's tertiary insurer"),
  'ins_total?': type('string').describe("Total amount paid by patient's insurers"),
  'insurance_status?': type('string').describe(
    'This corresponds to the "Status/Adj Type" from billing detail screen',
  ),
  'modifiers?': type(type('string').describe('String representation of modifier'))
    .array()
    .describe('List of 4 code modifiers'),
  'paid_total?': type('string').describe('Total amount paid'),
  'patient?': type('string').describe('Patient ID'),
  'posted_date?': type('string').describe(''),
  'price?': type('number').describe('Price of procedure'),
  procedure_type: type("'C' | 'H' | 'U' | 'S'").describe(
    'One of `"CPT(C)"`, `"HCPCS(H)"`, `"Custom(U)"`, use 1 character identifier when using `POST`',
  ),
  'pt_paid?': type('number').describe('Amount paid by patient'),
  'quantity?': type('number').describe(''),
  'service_date?': type('string').describe('Date on which the service was rendered'),
  'units?': type('string').describe('Default to "UN"'),
  'updated_at?': type('string').describe(''),
})

export type BillingLineItem = typeof BillingLineItemSchema.infer

export const BillingProfileSchema = type({
  'archived?': type('boolean').describe(''),
  'cpt_codes?': type(
    type({
      'code?': type('string').describe(''),
      'diagnosis_pointers_icd10?': type(type('string').describe(''))
        .array()
        .describe('ICD10 codes represented in strings'),
      'diagnosis_pointers_icd9?': type(type('string').describe(''))
        .array()
        .describe('ICD9 codes represented in strings'),
      'modifiers?': type(type('string').describe(''))
        .array()
        .describe('Modifiers represented in strings'),
      'ndc_code?': type(
        type({
          'ndc_package_code?': type('string').describe(''),
          'quantity?': type('string').describe(''),
          'units?': type("'F2' | 'GR' | 'ME' | 'ML' | 'UN'").describe(
            'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
          ),
        }).describe('NDC code object'),
      )
        .array()
        .describe('Array of NDC Code objects'),
      'price?': type('string').describe('This field is represented in string format'),
      'quantity?': type('string').describe('This field is represented in string format'),
    }).describe('CPT Code object'),
  )
    .array()
    .describe('Array of CPT Code objects'),
  'created_at?': type('string').describe(''),
  'custom_procedure_codes?': type(
    type({
      'code?': type('string').describe(''),
      'price?': type('string').describe('This field is represented in string format'),
      'quantity?': type('string').describe('This field is represented in string format'),
    }).describe('Custom procedure code object'),
  )
    .array()
    .describe('Array of custom procedure code objects'),
  'doctor?': type('string').describe(''),
  'hcpcs_codes?': type(
    type({
      'code?': type('string').describe(''),
      'diagnosis_pointers_icd10?': type(type('string').describe('ICD Code in string format'))
        .array()
        .describe('ICD10 codes represented in array of strings'),
      'diagnosis_pointers_icd9?': type(type('string').describe('ICD9 Code in string format'))
        .array()
        .describe('ICD9 codes represented in array of strings'),
      'modifiers?': type(type('string').describe('Modifier in string format'))
        .array()
        .describe('Modifiers represented in array of strings'),
      'ndc_code?': type(
        type({
          'ndc_package_code?': type('string').describe(''),
          'quantity?': type('string').describe(''),
          'units?': type("'F2' | 'GR' | 'ME' | 'ML' | 'UN'").describe(
            'Can be one of `F2`(International Unit), `GR`(Gram), `ME`(Milligram), `ML`(Millimeter) or `UN`(Unit)',
          ),
        }).describe('NDC code object'),
      )
        .array()
        .describe('Array of NDC Code objects'),
      'price?': type('string').describe('This field is represented in string format'),
      'quantity?': type('string').describe('This field is represented in string format'),
    }).describe('HCPCS code object'),
  )
    .array()
    .describe('Array of HCPCS Code objects'),
  'icd10_codes?': type(type('string').describe('ICD10 Code in string format'))
    .array()
    .describe('ICD10 Codes represented in string format'),
  'icd9_codes?': type(type('string').describe('ICD9 Code in string format'))
    .array()
    .describe('ICD9 Codes represented in string format'),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type BillingProfile = typeof BillingProfileSchema.infer

export const CarePlanSchema = type({
  'appointment?': type('string').describe(''),
  'code?': type('string').describe(''),
  'code_system?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  'description?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'instructions?': type('string').describe(''),
  'patient?': type('string').describe(''),
  'plan_type?': type("'1' | '2' | '3' | '4' | '5' | '6'").describe(
    'Can be one of the following: `1`(Goal), `2`(Patient education), `3`(Patient decision aid), `4`(Patient clinical instruction), `5`(Referral to other doctor), `6`(Health concerns)',
  ),
  'scheduled_date?': type('string').describe(''),
  'title?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type CarePlan = typeof CarePlanSchema.infer

export const CareTeamMemberSchema = type({
  'appointment?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'patient?': type('string').describe(''),
  'user?': type('string').describe(''),
})

export type CareTeamMember = typeof CareTeamMemberSchema.infer

export const CashPaymentSchema = type({
  'amount?': type('number').describe('Amount of cash for this payment, cannot be zero'),
  'appointment?': type('number.integer').describe(
    'If this is absent, the apponitment will be inferred from line item',
  ),
  'created_at?': type('string').describe(''),
  'created_by?': type('string').describe(''),
  'doctor?': type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  'line_item?': type('number.integer').describe(''),
  'notes?': type('string').describe(''),
  patient: type('number.integer').describe(''),
  'payment_method?': type(
    "'CASH' | 'CHCK' | 'DBIT' | 'CRDT' | 'AMEX' | 'VISA' | 'MSTR' | 'DISC' | 'SQR1' | 'SQRE' | 'PTPA' | 'ONPT' | 'OTHR'",
  ).describe(
    '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
  ),
  'payment_transaction_type?': type("'' | 'REF' | 'COR' | 'COPAY' | 'COINSR' | 'OTHR'").describe(
    '`"" for Credit, "REF" for Refund, "COR" for Correction, "COPAY" for Copay, "COINSR" for Coinsurance, "OTHR" for Other`',
  ),
  'posted_date?': type('string').describe(''),
  'received_date?': type('string').describe(''),
  'trace_number?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type CashPayment = typeof CashPaymentSchema.infer

export const CashPaymentLogSchema = type({
  'action?': type("'C' | 'U' | 'D' | 'F' | 'A'").describe(
    '`C`(Create), `U`(Update), `D`(Delete), `F`(Fill), `A`(Autofill)',
  ),
  'amount?': type('number').describe(''),
  'appointment?': type('string').describe('ID of appointment associated with the payment'),
  'created_by?': type('string').describe('ID of user who created the payment'),
  'doctor?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'patient?': type('string').describe(''),
  'payment_method?': type(
    "'CASH' | 'CHCK' | 'DBIT' | 'CRDT' | 'AMEX' | 'VISA' | 'MSTR' | 'DISC' | 'SQR1' | 'SQRE' | 'PTPA' | 'ONPT' | 'OTHR'",
  ).describe(
    '`"CASH", "CHCK" for Check, "DBIT" for Debit, "CRDT" for Credit Card, "AMEX" for American Express, "VISA", "MSTR" for Mastercard, "DISC" for Discover, "SQR1" for Square (legacy), "SQRE" for Square, "PTPA" for Patient Payments, "ONPT" for onpatient, "OTHR" for Other`',
  ),
  'source?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type CashPaymentLog = typeof CashPaymentLogSchema.infer

export const ClaimBillingNotesSchema = type({
  appointment: type('number.integer').describe(''),
  'created_at?': type('string').describe(''),
  'created_by?': type('string').describe('ID of `/users` when created the note'),
  'id?': type('number.integer').describe(''),
  'text?': type('string').describe(''),
})

export type ClaimBillingNotes = typeof ClaimBillingNotesSchema.infer

export const ClinicalNoteSchema = type({
  'appointment?': type('string').describe(''),
  'archived?': type('boolean').describe(''),
  'clinical_note_sections?': type(
    type({
      'clinical_note_template?': type('number.integer').describe(''),
      'name?': type('string').describe(''),
      'values?': type(
        type({
          'clinical_note_field?': type('number.integer').describe(''),
          'id?': type('number.integer').describe(''),
          'value?': type('string').describe(''),
        }).describe(''),
      )
        .array()
        .describe(''),
    }).describe(''),
  )
    .array()
    .describe(''),
  'patient?': type('string').describe(''),
})

export type ClinicalNote = typeof ClinicalNoteSchema.infer

export const ConsentFormSchema = type({
  'archived?': type('boolean').describe(''),
  assign_by_default: type('boolean').describe(
    'If true, consent form will always be automatically assigned to appointments',
  ),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  is_mandatory: type('boolean').describe(
    'If true, consent form must be signed prior to appointment check in',
  ),
  'order?': type('number.integer').describe(
    'The order of consent forms that will show in management screen',
  ),
  title: type('string').describe(''),
  'updated_at?': type('string').describe(''),
  uri: type('string').describe(
    'Files are passed using `multipart/form-data` encoding, but returned as URLs.',
  ),
})

export type ConsentForm = typeof ConsentFormSchema.infer

export const CoverageSchema = type({
  'appointment?': type('string').describe(''),
  'cob_level?': type('string').describe(
    'The level of insurance the eligibility check was run on. Can be one of the following: `Primary Insurance` or `Secondary Insurance`',
  ),
  'coverage_details?': type('string').describe(
    'A variable size object containing the details of the eligibility check, if returned by the clearinghouse that ran the eligibility check',
  ),
  'coverage_subscriber?': type('string').describe(
    'A variable size object containing subscriber information, if returned by the clearinghouse that ran the eligibility check',
  ),
  'eligibility?': type('string').describe(
    "\nValue | Description\n--- | ----\n`'1'` | Active Coverage\n`'2'` | Active - Full Risk Capitation\n`'3'` | Active - Services Capitated\n`'4'` | Active - Services Capitated to Primary Care Physician\n`'5'` | Active - Pending Investigation\n`'6'` | Inactive\n`'7'` | Inactive - Pending Eligibility Update\n`'8'` | Inactive - Pending Investigation\n`'A'` | Co-Insurance\n`'B'` | Co-Payment\n`'C'` | Deductible\n`'CB'` | Coverage Basis\n`'D'` | Benefit Description\n`'E'` | Exclusions\n`'F'` | Limitations\n`'G'` | Out of Pocket (Stop Loss)\n`'H'` | Unlimited\n`'I'` | Non-Covered\n`'J'` | Cost Containment\n`'K'` | Reserve\n`'L'` | Primary Care Provider\n`'M'` | Pre-existing Condition\n`'MC'` | Managed Care Coordinator\n`'N'` | Services Restricted to Following Provider\n`'O'` | Not Deemed a Medical Necessity\n`'P'` | Benefit Disclaimer\n`'Q'` | Second Surgical Opinion Required\n`'R'` | Other or Additional Payor\n`'S'` | Prior Year(s) History\n`'T'` | Card(s) Reported Lost/Stolen\n`'U'` | Contact Following Entity for Eligibility or Benefit Information\n`'V'` | Cannot Process\n`'W'` | Other Source of Data\n`'X'` | Health Care Facility\n`'Y'` | Spend Down\n",
  ),
  'patient?': type('string').describe(''),
  'payer_name?': type('string').describe(
    'The name of the payer as returned by the clearinghouse that ran the eligibility check',
  ),
  'query_date?': type('string').describe('The time at which the request was made'),
  'request_service_type?': type
    .enumerated(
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
    )
    .describe(
      "\nValue | Description\n--- | ----\n`'1'` | Medical Care\n`'2'` | Surgical\n`'3'` | Consultation\n`'4'` | Diagnostic X-Ray\n`'5'` | Diagnostic Lab\n`'6'` | Radiation Therapy\n`'7'` | Anesthesia\n`'8'` | Surgical Assistance\n`'9'` | Other Medical\n`'10'` | Blood Charges\n`'11'` | Used Durable Medical Equipment\n`'12'` | Durable Medical Equipment Purchase\n`'13'` | Ambulatory Service Center Facility\n`'14'` | Renal Supplies in the Home\n`'15'` | Alternate Method Dialysis\n`'16'` | Chronic Renal Disease (CRD) Equipment\n`'17'` | Pre-Admission Testing\n`'18'` | Durable Medical Equipment Rental\n`'19'` | Pneumonia Vaccine\n`'20'` | Second Surgical Opinion\n`'21'` | Third Surgical Opinion\n`'22'` | Social Work\n`'23'` | Diagnostic Dental\n`'24'` | Periodontics\n`'25'` | Restorative\n`'26'` | Endodontics\n`'27'` | Maxillofacial Prosthetics\n`'28'` | Adjunctive Dental Services\n`'30'` | Health Benefit Plan Coverage\n`'32'` | Plan Waiting Period\n`'33'` | Chiropractic\n`'34'` | Chiropractic Office Visits\n`'35'` | Dental Care\n`'36'` | Dental Crowns\n`'37'` | Dental Accident\n`'38'` | Orthodontics\n`'39'` | Prosthodontics\n`'40'` | Oral Surgery\n`'41'` | Routine (Preventive) Dental\n`'42'` | Home Health Care\n`'43'` | Home Health Prescriptions\n`'44'` | Home Health Visits\n`'45'` | Hospice\n`'46'` | Respite Care\n`'47'` | Hospital\n`'48'` | Hospital - Inpatient\n`'49'` | Hospital - Room and Board\n`'50'` | Hospital - Outpatient\n`'51'` | Hospital - Emergency Accident\n`'52'` | Hospital - Emergency Medical\n`'53'` | Hospital - Ambulatory Surgical\n`'54'` | Long Term Care\n`'55'` | Major Medical\n`'56'` | Medically Related Transportation\n`'57'` | Air Transportation\n`'58'` | Cabulance\n`'59'` | Licensed Ambulance\n`'60'` | General Benefits\n`'61'` | In-vitro Fertilization\n`'62'` | MRI/CAT Scan\n`'63'` | Donor Procedures\n`'64'` | Acupuncture\n`'65'` | Newborn Care\n`'66'` | Pathology\n`'67'` | Smoking Cessation\n`'68'` | Well Baby Care\n`'69'` | Maternity\n`'70'` | Transplants\n`'71'` | Audiology Exam\n`'72'` | Inhalation Therapy\n`'73'` | Diagnostic Medical\n`'74'` | Private Duty Nursing\n`'75'` | Prosthetic Device\n`'76'` | Dialysis\n`'77'` | Otological Exam\n`'78'` | Chemotherapy\n`'79'` | Allergy Testing\n`'80'` | Immunizations\n`'81'` | Routine Physical\n`'82'` | Family Planning\n`'83'` | Infertility\n`'84'` | Abortion\n`'85'` | AIDS\n`'86'` | Emergency Services\n`'87'` | Cancer\n`'88'` | Pharmacy\n`'89'` | Free Standing Prescription Drug\n`'90'` | Mail Order Prescription Drug\n`'91'` | Brand Name Prescription Drug\n`'92'` | Generic Prescription Drug\n`'93'` | Podiatry\n`'94'` | Podiatry - Office Visits\n`'95'` | Podiatry - Nursing Home Visits\n`'96'` | Professional (Physician)\n`'97'` | Anesthesiologist\n`'98'` | Professional (Physician) Visit - Office\n`'99'` | Professional (Physician) Visit - Inpatient\n`'A0'` | Professional (Physician) Visit - Outpatient\n`'A1'` | Professional (Physician) Visit - Nursing Home\n`'A2'` | Professional (Physician) Visit - Skilled Nursing Facility\n`'A3'` | Professional (Physician) Visit - Home\n`'A4'` | Psychiatric\n`'A5'` | Psychiatric - Room and Board\n`'A6'` | Psychotherapy\n`'A7'` | Psychiatric - Inpatient\n`'A8'` | Psychiatric - Outpatient\n`'A9'` | Rehabilitation\n`'AA'` | Rehabilitation - Room and Board\n`'AB'` | Rehabilitation - Inpatient\n`'AC'` | Rehabilitation - Outpatient\n`'AD'` | Occupational Therapy\n`'AE'` | Physical Medicine\n`'AF'` | Speech Therapy\n`'AG'` | Skilled Nursing Care\n`'AH'` | Skilled Nursing Care - Room and Board\n`'AI'` | Substance Abuse\n`'AJ'` | Alcoholism\n`'AK'` | Drug Addiction\n`'AL'` | Vision (Optometry)\n`'AM'` | Frames\n`'AN'` | Routine Exam\n`'AO'` | Lenses\n`'AQ'` | Nonmedically Necessary Physical\n`'AR'` | Experimental Drug Therapy\n`'B1'` | Burn Care\n`'B2'` | Brand Name Prescription Drug - Formulary\n`'B3'` | Brand Name Prescription Drug - Non-Formulary\n`'BA'` | Independent Medical Evaluation\n`'BB'` | Partial Hospitalization (Psychiatric)\n`'BC'` | Day Care (Psychiatric)\n`'BD'` | Cognitive Therapy\n`'BE'` | Massage Therapy\n`'BF'` | Pulmonary Rehabilitation\n`'BG'` | Cardiac Rehabilitation\n`'BH'` | Pediatric\n`'BI'` | Nursery\n`'BJ'` | Skin\n`'BK'` | Orthopedic\n`'BL'` | Cardiac\n`'BM'` | Lymphatic\n`'BN'` | Gastrointestinal\n`'BP'` | Endocrine\n`'BQ'` | Neurology\n`'BR'` | Eye\n`'BS'` | Invasive Procedures\n`'BT'` | Gynecological\n`'BU'` | Obstetrical\n`'BV'` | Obstetrical/Gynecological\n`'BW'` | Mail Order Prescription Drug: Brand Name\n`'BX'` | Mail Order Prescription Drug: Generic\n`'BY'` | Physician Visit - Office: Sick\n`'BZ'` | Physician Visit - Office: Well\n`'C1'` | Coronary Care\n`'CA'` | Private Duty Nursing - Inpatient\n`'CB'` | Private Duty Nursing - Home\n`'CC'` | Surgical Benefits - Professional (Physician)\n`'CD'` | Surgical Benefits - Facility\n`'CE'` | Mental Health Provider - Inpatient\n`'CF'` | Mental Health Provider - Outpatient\n`'CG'` | Mental Health Facility - Inpatient\n`'CH'` | Mental Health Facility - Outpatient\n`'CI'` | Substance Abuse Facility - Inpatient\n`'CJ'` | Substance Abuse Facility - Outpatient\n`'CK'` | Screening X-ray\n`'CL'` | Screening laboratory\n`'CM'` | Mammogram, High Risk Patient\n`'CN'` | Mammogram, Low Risk Patient\n`'CO'` | Flu Vaccination\n`'CP'` | Eyewear and Eyewear Accessories\n`'CQ'` | Case Management\n`'DG'` | Dermatology\n`'DM'` | Durable Medical Equipment\n`'DS'` | Diabetic Supplies\n`'GF'` | Generic Prescription Drug - Formulary\n`'GN'` | Generic Prescription Drug - Non-Formulary\n`'GY'` | Allergy\n`'IC'` | Intensive Care\n`'MH'` | Mental Health\n`'NI'` | Neonatal Intensive Care\n`'ON'` | Oncology\n`'PT'` | Physical Therapy\n`'PU'` | Pulmonary\n`'RN'` | Renal\n`'RT'` | Residential Psychiatric Treatment\n`'TC'` | Transitional Care\n`'TN'` | Transitional Nursery Care\n`'UC'` | Urgent Care\n",
    ),
  'service_type_description?': type('string').describe(''),
})

export type Coverage = typeof CoverageSchema.infer

export const CustomAppointmentFieldTypeSchema = type({
  'archived?': type('boolean').describe(
    'Indicates that the object has been soft-deleted and should not be used',
  ),
  'created_at?': type('string').describe(''),
  'doctor?': type('string').describe(''),
  'field_desc?': type('string').describe('Description of the custom field'),
  'field_name?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'order?': type('number.integer').describe("displayed order in patient's demographic page"),
  'updated_at?': type('string').describe(''),
})

export type CustomAppointmentFieldType = typeof CustomAppointmentFieldTypeSchema.infer

export const CustomInsurancePlanNameSchema = type({
  'archived?': type('boolean').describe(''),
  'created_at?': type('string').describe(''),
  'doctor?': type('string').describe(
    'List custom appointment fields defined by the doctor with the given ID',
  ),
  'id?': type('number.integer').describe(''),
  'insurance_plan_name?': type('string').describe('Custom name'),
  'updated_at?': type('string').describe(''),
  'user?': type('string').describe('User who created the custom insurance plan name'),
})

export type CustomInsurancePlanName = typeof CustomInsurancePlanNameSchema.infer

export const CustomPatientFieldTypeSchema = type({
  'allowed_values?': type('string').describe(
    'Allowed values if needed. Values must be separated by comma `,`',
  ),
  'archived?': type('boolean').describe(
    'Indicates that the object has been soft-deleted, and should not be used',
  ),
  'description?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  name: type('string').describe(''),
  'template_name?': type('string').describe(
    'Custom Patient Demographics with `template_name` set can be inserted into clinical notes via Form Builder. Only letters (a-z or A-Z), numbers (0-9) or underscore(_) are allowed for template name.',
  ),
})

export type CustomPatientFieldType = typeof CustomPatientFieldTypeSchema.infer

export const CustomVitalTypeSchema = type({
  'allowed_values?': type(type('string').describe(''))
    .array()
    .describe(
      "If `data_type` is `single_sel`, this is the array of values in the select's dropdown.",
    ),
  'archived?': type('boolean').describe(
    'Indicates that the object has been soft-deleted and should not be used',
  ),
  'data_type?': type("'text' | 'number' | 'single_sel'").describe(
    'One of `text`, `number`, or `single_sel`',
  ),
  'description?': type('string').describe(''),
  'doctor?': type('string').describe('ID of the doctor who created the custom vital'),
  'fraction_delimiter?': type('string').describe(
    'If `is_fraction_field` is true, this is the character separating the numerator and denominator',
  ),
  'id?': type('number.integer').describe(''),
  'is_fraction_field?': type('boolean').describe(''),
  'name?': type('string').describe(''),
  'unit?': type('string').describe(''),
})

export type CustomVitalType = typeof CustomVitalTypeSchema.infer

export const DoctorSchema = type({
  'cell_phone?': type('string').describe(''),
  'country?': type
    .enumerated(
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
    )
    .describe('Two-letter conutry code. Default is `US`'),
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'group_npi_number?': type('string').describe(''),
  'home_phone?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'is_account_suspended?': type('boolean').describe(
    "Indicates the doctor's account is suspended or not",
  ),
  'job_title?': type(
    "'' | 'Provider/Staff (Private Practice)' | 'Provider/Staff (Hospital)' | 'Patients/Interview Candidate' | 'Educator/Student' | 'API/Developer' | 'Consultant' | 'Other'",
  ).describe(''),
  'last_name?': type('string').describe(''),
  'npi_number?': type('string').describe(
    'If both this field and `group_npi_number` are set, prefer this field',
  ),
  'office_phone?': type('string').describe(''),
  'practice_group?': type('string').describe(
    'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
  ),
  'practice_group_name?': type('string').describe(''),
  'profile_picture?': type('string').describe(''),
  'specialty?': type('string').describe(''),
  'suffix?': type('string').describe(''),
  'timezone?': type('string').describe(''),
  'website?': type('string').describe(''),
})

export type Doctor = typeof DoctorSchema.infer

export const DoctorFeeScheduleSchema = type({
  'allowed_amount?': type('number').describe(
    'Typical allowed amount for payer. Not used if blank.',
  ),
  'base_price?': type('number').describe(''),
  'billing_description?': type('string').describe(''),
  'cash_price?': type('number').describe(''),
  'code?': type('string').describe(''),
  'code_type?': type("'CPT' | 'HCPCS' | 'Custom' | 'ICD9' | 'ICD10' | 'Revenue'").describe(''),
  'cpt_hcpcs_modifier1?': type('string').describe(''),
  'cpt_hcpcs_modifier2?': type
    .enumerated(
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
    )
    .describe(''),
  'cpt_hcpcs_modifier3?': type
    .enumerated(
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
    )
    .describe(''),
  'cpt_hcpcs_modifier4?': type
    .enumerated(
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
    )
    .describe(''),
  'created_at?': type('string').describe(''),
  'description?': type('string').describe(''),
  'doctor?': type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  'insured_out_of_network_price?': type('number').describe(''),
  'insured_price?': type('number').describe(''),
  'ndc_code?': type('string').describe(''),
  'ndc_quantity?': type('number').describe(''),
  'ndc_units?': type("'F2' | 'GR' | 'ME' | 'ML' | 'UN'").describe(''),
  'office?': type('number.integer').describe(''),
  'payer_id?': type('string').describe(
    'Fee Schedule pricing specific to this payer, if null, then applies as default to all payers without a more specific fee schedule.',
  ),
  'picklist_category?': type('string').describe('Optional: Category to organize the code into.'),
  'plan_name?': type('string').describe('Name of insurance plan.'),
  'updated_at?': type('string').describe(''),
})

export type DoctorFeeSchedule = typeof DoctorFeeScheduleSchema.infer

export const DoctorMessageSchema = type({
  'archived?': type('boolean').describe(
    'If true, indicates that the message has been soft-deleted',
  ),
  'attachment?': type('string').describe(
    'Files are passed using `multipart/form-data` encoding, but returned as URLs.',
  ),
  doctor: type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  'message_notes?': type(
    type({
      'created_at?': type('string').describe(''),
      'created_by?': type('string').describe('ID of `/api/users` who created the note'),
      'text?': type('string').describe('Content of the note'),
    }).describe('Additional note'),
  )
    .array()
    .describe('Array of notes attached to the message'),
  'owner?': type('string').describe(
    'ID of `/api/users` who owns the message, who may be the doctor themselves or one of their staff members',
  ),
  'patient?': type('number.integer').describe(
    'ID of patient that the message concerns, if applicable',
  ),
  'read?': type('boolean').describe(''),
  'received_at?': type('string').describe(''),
  'responsible_user?': type('string').describe(
    'ID of `/api/users` who has been assigned to process the message, who may be the doctor themselves or one of their staff members',
  ),
  'starred?': type('boolean').describe(''),
  title: type('string').describe(''),
  'type?': type
    .enumerated(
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
    )
    .describe(
      '\nValue | Description\n----- | -----------\n`"GP"` | Generated PDF\n`"GC"` | Generated CSV\n`"GZ"` | Generated ZIP\n`"IF"` | Incoming Fax\n`"OF"` | Outgoing Fax\n`"IL"` | Incoming Labs\n`"IR"` | Inbound Referrals\n`"OR"` | Outbound Referrals\n`"IE"` | Incoming eRx\n`"OA"` | Online Appointments\n`"PO"` | Patient Onboarding\n`"PI"` | Patient Incoming Message\n`"PM"` | Patient Outgoing Message\n`"OO"` | Demo Meeting Message\n`"OD"` | Outbound Direct Message\n`"ID"` | Inbound Direct Message\n',
    ),
  'updated_at?': type('string').describe(''),
  'workflow_step?': type('string').describe(
    'Used by doctors and their staff to keep track of what step of processing the message is in',
  ),
})

export type DoctorMessage = typeof DoctorMessageSchema.infer

export const EOBObjectSchema = type({
  'check_date?': type('string').describe(
    'Date of check. If missing, default to the date when the request is made',
  ),
  'deposit_date?': type('string').describe('Date when EOB gets deposited.'),
  doctor: type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  insurance_payer_id: type('string').describe(''),
  insurance_payer_name: type('string').describe(''),
  insurance_payer_trace_number: type('string').describe(''),
  'payment_method?': type(
    "'' | 'ACH' | 'BOPCCP' | 'BOPCTX' | 'CHK' | 'FWT' | 'VPAY' | 'NON'",
  ).describe(
    '`""` - Unknown, `"ACH"` - Automated Clearing House (ACH), `"BOPCCP"` - Cash Concentration/Disbursement plus Addenda (CCD+) (ACH), `"BOPCTX"` - Corporate Trade Exchange (CTX) (ACH), `"CHK"` - Check, `"FWT"` - Federal Reserve Funds/Wire Transfer - Nonrepetitive, `"VPAY"` - vPayment, `"NON"` - Non-Payment Data',
  ),
  'posted_date?': type('string').describe(''),
  'scanned_eob?': type('string').describe(''),
  'total_paid?': type('number').describe('Total amount paid. If missing, default to 0.00'),
  'updated_at?': type('string').describe(''),
})

export type EOBObject = typeof EOBObjectSchema.infer

export const ImplantableDeviceSchema = type({
  'archived?': type('boolean').describe(''),
  'brand_name?': type('string').describe(''),
  'company_name?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  'expiration_date?': type('string').describe(''),
  'gmdn_pt_name?': type('string').describe(
    '"GMDN PT Name" or "SNOMED CT Description" mapped to the attribute in  the "GMDN PT Name"',
  ),
  'id?': type('number.integer').describe(''),
  'manufacturing_date?': type('string').describe(''),
  'patient?': type('string').describe(''),
  'procedure?': type('string').describe('ID of `/api/procedures` object'),
  'serial_number?': type('string').describe(''),
  'status?': type("'active' | 'inactive'").describe("One of `'active'` or `'inactive'`"),
  'udi?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
  'version_or_model?': type('string').describe(''),
})

export type ImplantableDevice = typeof ImplantableDeviceSchema.infer

export const InsuranceSchema = type({
  'payer_id?': type('string').describe(''),
  'payer_name?': type('string').describe(''),
  'state?': type('string').describe(''),
})

export type Insurance = typeof InsuranceSchema.infer

export const InventoryCategorySchema = type({
  'archived?': type('boolean').describe('If the category is archived or not'),
  'category_type?': type("'vaccine' | 'product' | 'service'").describe(
    'Can be one of `"vaccine"`, `"product"` or `"service"`',
  ),
  'created_at?': type('string').describe(''),
  'doctor?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe('Name of the inventory category'),
  'updated_at?': type('string').describe(''),
})

export type InventoryCategory = typeof InventoryCategorySchema.infer

export const InventoryVaccineSchema = type({
  'category?': type('number.integer').describe('ID of `/api/inventory_categories`'),
  'cost?': type('number').describe('Base cost for consumables.'),
  'created_at?': type('string').describe(''),
  'current_quantity?': type('number.integer').describe(
    'This field can onlyu be changed by creating new patient vaccine record. Current quantity of an inventory vaccine is calculated by subtract number of records pointing to this inventory from the original quantity value.',
  ),
  'cvx_code?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'expiry?': type('string').describe('When will the vaccine expire'),
  'id?': type('number.integer').describe(''),
  'lot_number?': type('string').describe(''),
  'manufacturer?': type('string').describe(''),
  manufacturer_code: type('string').describe(''),
  name: type('string').describe(''),
  'note?': type('string').describe(''),
  'original_quantity?': type('number.integer').describe('Default to zero'),
  'price?': type('number').describe(''),
  'price_with_tax?': type('number').describe(''),
  'sales_tax_applicable?': type('boolean').describe(
    'Is sales tax applicable to this service/product? Default to false',
  ),
  'status?': type("'active' | 'inactive' | 'archived' | 'voided'").describe(
    'Status of vaccine, could be one of `active`, `inactive`, `archived`, `voided`, default to `active`',
  ),
  'updated_at?': type('string').describe(''),
  'vaccination_type?': type('string').describe('Default to `"standard vaccine"`'),
})

export type InventoryVaccine = typeof InventoryVaccineSchema.infer

export const LabOrderSchema = type({
  'accession_number?': type('string').describe('For external use only'),
  doctor: type('number.integer').describe(''),
  'documents?': type(type('string').describe('ID of an associated lab document'))
    .array()
    .describe('Associated `/lab_documents` objects'),
  'icd10_codes?': type(
    type({
      'code?': type('string').describe('The numeric ICD-10 code'),
      'description?': type('string').describe('Short description  of the ICD-10 code'),
    }).describe(''),
  )
    .array()
    .describe('ICD-10 codes of the conditions which the tests concerns.'),
  'id?': type('number.integer').describe(''),
  'notes?': type('string').describe(''),
  patient: type('number.integer').describe(''),
  'priority?': type("'N' | 'S'").describe('`"Normal"` or `"STAT"`. Default `"Normal"`'),
  'requisition_id?': type('string').describe(
    'The ID printed on the requisition PDF. Generally the same as id.',
  ),
  'status?': type('string').describe(
    'Equivalent to HL7\'s ORC.5. Defaults to `"N"`.\nValue | Notes\n----- | -----\n`"N"` | not sent                                          |\n`"Q"` | queued for processing                             |\n`"A"` | `ABN (Advance Beneficiary Notice)` required       |\n`"S"` | send                                              |\n`"R"` | results received                                  |\n`"E"` | error                                             |\n',
  ),
  sublab: type('number.integer').describe(''),
  'timestamp?': type('string').describe('Time at which the order was submitted. Defaults to now'),
})

export type LabOrder = typeof LabOrderSchema.infer

export const LabOrderDocumentSchema = type({
  document: type('string').describe(''),
  'id?': type('number.integer').describe(''),
  lab_order: type('number.integer').describe('ID of the order this document is associated with'),
  'timestamp?': type('string').describe('Time at which the document was uploaded'),
  type: type("'REQ' | 'ABN' | 'R-A' | 'RES'").describe(
    '\nValue | Notes\n----- | -----\n`"REQ"` | requisition form                                              |\n`"ABN"` | `ABN (Advance Beneficiary Notice)`                            |\n`"R-A"` | requisition form and :abbr:`ABN (Advance Beneficiary Notice)` |\n`"RES"` | lab results                                                   |\n',
  ),
})

export type LabOrderDocument = typeof LabOrderDocumentSchema.infer

export const LabResultSchema = type({
  'abnormal_status?': type(
    "'L' | 'LL' | 'H' | 'HH' | '<' | '>' | 'A' | 'AA' | 'S' | 'R' | 'I' | 'NEG' | 'POS' | 'N' | ''",
  ).describe(
    "\nValue | Notes\n----- | -----\n`'L'` | `'low'`\n`'LL'` | `'alert low'`\n`'H'` | `'high'`\n`'HH'` | `'alert high'`\n`'<'` | `'panic low'`\n`'>'` | `'panic high'`\n`'A'` | `'abnormal'`\n`'AA'` | `'very abnormal'`\n`'S'` | `'susceptible'`\n`'R'` | `'resistant'`\n`'I'` | `'intermediate'`\n`'NEG'` | `'negative'`\n`'POS'` | `'positive'`\n`'N'` | `'normal'`\n`''` | `'no comment'`\n",
  ),
  'comments?': type('string').describe(''),
  document: type('number.integer').describe('ID of `/lab_documents` object for the result'),
  'group_code?': type('string').describe('This is the code used for grouping result data.'),
  'id?': type('number.integer').describe(''),
  'is_abnormal?': type('string').describe(
    "If true, the result will be flagged for the doctor's attention",
  ),
  'lab_order?': type('string').describe('ID of `/lab_orders` object the result belongs to'),
  lab_test: type('number.integer').describe('ID of `/lab_tests` object for the result'),
  'normal_range?': type('string').describe(
    'When ``value_is_numeric`` is True, this parameter must be a string of the form ``"<lower> <upper>", where both lower and upper are numerical``',
  ),
  'observation_code?': type('string').describe(''),
  'observation_description?': type('string').describe(
    'For example, ``"Blood Urea Nitrogen (BUN)"``',
  ),
  'specimen_received?': type('string').describe(''),
  status: type("'P' | 'I' | 'C' | 'F' | 'X'").describe(
    "\nValue | Notes\n----- | -----\n`'P'` | `'preliminary'`\n`'I'` | `'pending'`\n`'C'` | `'correction'`\n`'F'` | `'final'`\n`'X'` | `'canceled'`\n",
  ),
  test_performed: type('string').describe(''),
  'unit?': type('string').describe('Unit used for the value'),
  value: type('string').describe(''),
  'value_is_numeric?': type('boolean').describe('Default to `False`'),
})

export type LabResult = typeof LabResultSchema.infer

export const LabTestSchema = type({
  'code?': type('string').describe(''),
  'collection_date?': type('string').describe('The date the specimen were collected'),
  'description?': type('string').describe('Short description of the ICD-10 code'),
  'id?': type('number.integer').describe(''),
  'internal_notes?': type('string').describe('Notes which are meant for, and read by, the labs'),
  lab_order: type('number.integer').describe('ID of associated lab order'),
  'name?': type('string').describe('Name for the test'),
  'report_notes?': type('string').describe(
    'Notes which are not meant for labs, but are copied on the results.',
  ),
  'specimen_condition?': type('string').describe(''),
  'specimen_source?': type('string').describe(''),
  'specimen_total_volume?': type('number').describe(''),
  'status?': type("'P' | 'I' | 'C' | 'F' | 'X'").describe(
    'One of `"preliminary"`, `"pending"`, `"correction"`, `"final"` or `"canceled"`. Defaults to `"preliminary"`',
  ),
})

export type LabTest = typeof LabTestSchema.infer

export const LabVendorLocationSchema = type({
  facility_code: type('string').describe('Used for identifying the lab in orders and results'),
  'id?': type('number.integer').describe(''),
  name: type('string').describe(''),
  'vendor_name?': type('string').describe(''),
})

export type LabVendorLocation = typeof LabVendorLocationSchema.infer

export const LineItemTransactionSchema = type({
  'adjustment?': type('number').describe('Adjustment from total billed'),
  'adjustment_group_code?': type("'' | 'CO' | 'OA' | 'PI' | 'PR'").describe(
    'Group code for adjustment',
  ),
  'adjustment_reason?': type
    .enumerated(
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
    )
    .describe('Reason for adjustment'),
  'appointment?': type('number.integer').describe('Appointment ID'),
  'check_date?': type('string').describe('Date of check'),
  'claim_status?': type
    .enumerated(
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
    )
    .describe('Status of claim'),
  'created_at?': type('string').describe(''),
  'doctor?': type('number.integer').describe('Doctor ID'),
  'id?': type('number.integer').describe(''),
  'ins_name?': type('number.integer').describe(
    'Can be one of the following, `1`(Primary Insurance), `2`(Secondary Insurance)',
  ),
  'ins_paid?': type('number').describe(''),
  'line_item?': type('number.integer').describe('ID of `/api/line_item` object'),
  'patient?': type('number.integer').describe(''),
  'posted_date?': type('string').describe('Date when transaction is created'),
  'trace_number?': type('string').describe('Check number'),
  'updated_at?': type('string').describe(''),
})

export type LineItemTransaction = typeof LineItemTransactionSchema.infer

export const OfficeSchema = type({
  'address?': type('string').describe(''),
  'archived?': type('boolean').describe(
    'Indicates that the object has been soft-deleted and should not be used',
  ),
  'city?': type('string').describe(''),
  'country?': type
    .enumerated(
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
    )
    .describe('Two-letter country code'),
  'doctor?': type('string').describe('ID of the doctor who owns the office'),
  'end_time?': type('string').describe('Truncated to the hour. Default is `24:00`'),
  'exam_rooms?': type('string').describe(''),
  'fax_number?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe(''),
  'online_scheduling?': type('boolean').describe('Default is `false`'),
  'online_timeslots?': type(
    type({
      'day?': type('number.integer').describe('`0`(Monday), ..., `6`(Sunday)'),
      'hour?': type('number.integer').describe('From `0` to `23`'),
      'minute?': type('number.integer').describe('One of `0`, `15`, `30` or `45`'),
    }).describe(''),
  )
    .array()
    .describe('Array of timslots'),
  'phone_number?': type('string').describe(''),
  'start_time?': type('string').describe('Truncated to the hour. Default is `00:00:00`'),
  'state?': type
    .enumerated(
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
    )
    .describe('Two-letter abbreviation'),
  'tax_id_number_professional?': type('string').describe('Billing Tax ID #'),
  'zip_code?': type('string').describe(''),
})

export type Office = typeof OfficeSchema.infer

export const PatientSchema = type({
  'address?': type('string').describe(''),
  'auto_accident_insurance?': type({
    'auto_accident_case_number?': type('string').describe(''),
    'auto_accident_claim_rep_address?': type('string').describe(''),
    'auto_accident_claim_rep_city?': type('string').describe(''),
    'auto_accident_claim_rep_is_insurer?': type('boolean').describe(
      "Is the insurer's claim representative the insurer?",
    ),
    'auto_accident_claim_rep_name?': type('string').describe(''),
    'auto_accident_claim_rep_state?': type
      .enumerated(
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
      )
      .describe(''),
    'auto_accident_claim_rep_zip?': type('string').describe(''),
    'auto_accident_company?': type('string').describe(''),
    'auto_accident_date_of_accident?': type('string').describe(''),
    'auto_accident_disabled_from_date?': type('string').describe(
      'Patient was disabled (unable to work) from',
    ),
    'auto_accident_disabled_to_date?': type('string').describe(
      'Patient was disabled (unable to work) to',
    ),
    'auto_accident_had_similar_condition?': type('boolean').describe(
      'Has the patient had same or similar condition?',
    ),
    'auto_accident_is_subscriber_the_patient?': type('boolean').describe(
      "True if the insurance policy is under patient's own name.",
    ),
    'auto_accident_notes?': type('string').describe(''),
    'auto_accident_patient_relationship_to_subscriber?': type
      .enumerated(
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
      )
      .describe(''),
    'auto_accident_payer_address?': type('string').describe(''),
    'auto_accident_payer_city?': type('string').describe(''),
    'auto_accident_payer_id?': type('string').describe('Auto Accident Payer ID'),
    'auto_accident_payer_state?': type
      .enumerated(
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
      )
      .describe(''),
    'auto_accident_payer_zip?': type('string').describe(''),
    'auto_accident_policy_number?': type('string').describe(''),
    'auto_accident_return_to_work_date?': type('string').describe(
      'If still disabled, patient should be able to return to work on',
    ),
    'auto_accident_significant_injury?': type.enumerated('YES', 'NO', 'N\\A').describe(''),
    'auto_accident_significant_injury_notes?': type('string').describe(''),
    'auto_accident_similar_condition_date?': type('string').describe(
      'Date of same or similar condition',
    ),
    'auto_accident_similar_condition_notes?': type('string').describe(''),
    'auto_accident_state_of_occurrence?': type
      .enumerated(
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
      )
      .describe(''),
    'auto_accident_still_under_care?': type('boolean').describe(
      'Is patient still under your care for this condition?',
    ),
    'auto_accident_subscriber_address?': type('string').describe(''),
    'auto_accident_subscriber_city?': type('string').describe(''),
    'auto_accident_subscriber_date_of_birth?': type('string').describe(''),
    'auto_accident_subscriber_first_name?': type('string').describe(''),
    'auto_accident_subscriber_last_name?': type('string').describe(''),
    'auto_accident_subscriber_middle_name?': type('string').describe(''),
    'auto_accident_subscriber_phone_number?': type('string').describe(''),
    'auto_accident_subscriber_social_security?': type('string').describe(''),
    'auto_accident_subscriber_state?': type
      .enumerated(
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
      )
      .describe(''),
    'auto_accident_subscriber_suffix?': type('string').describe(''),
    'auto_accident_subscriber_zip_code?': type('string').describe(''),
    'auto_accident_treatment_duration?': type('string').describe(''),
    'auto_accident_will_require_therapy?': type('boolean').describe(
      'Will the patient require rehabilitation and/or occupational therapy as a result of the injuries sustained in this accident?',
    ),
    'auto_accident_will_require_therapy_rec?': type('string').describe(''),
  }).describe(''),
  'cell_phone?': type('string').describe(''),
  'chart_id?': type('string').describe('Automatically set using first & last name if absent'),
  'city?': type('string').describe(''),
  'copay?': type('string').describe(''),
  'custom_demographics?': type(
    type({
      'field_type?': type('number.integer').describe('ID of the `/api/custom_demographics` object'),
      'updated_at?': type('string').describe(''),
      'value?': type('string').describe(''),
    }).describe('Custom demographic values the patient has'),
  )
    .array()
    .describe(''),
  'date_of_birth?': type('string').describe(''),
  'date_of_first_appointment?': type('string').describe('Date of first patient visit.'),
  'date_of_last_appointment?': type('string').describe('Date of previous patient visit'),
  'default_pharmacy?': type('string').describe("ncpdp id of patient's default pharmacy"),
  'disable_sms_messages?': type('boolean').describe(
    'If True, suppress SMS/Txt messages to this patient even if we have a cell phone # for them.',
  ),
  doctor: type('number.integer').describe(''),
  'email?': type('string').describe(''),
  'emergency_contact_name?': type('string').describe(''),
  'emergency_contact_phone?': type('string').describe(''),
  'emergency_contact_relation?': type('string').describe(''),
  'employer?': type('string').describe(''),
  'employer_address?': type('string').describe(''),
  'employer_city?': type('string').describe(''),
  'employer_state?': type('string').describe('Two-letter abbreviation'),
  'employer_zip_code?': type('string').describe(''),
  'ethnicity?': type("'blank' | 'hispanic' | 'not_hispanic' | 'declined'").describe(
    'One of `"blank"`, `"hispanic"`, `"not_hispanic"` or `"declined"`',
  ),
  'first_name?': type('string').describe(''),
  gender: type("'' | 'Male' | 'Female' | 'Other' | 'UNK' | 'ASKU'").describe(
    'One of `"Male"`, `"Female"`, or `"Other"`',
  ),
  'home_phone?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'last_name?': type('string').describe(''),
  'middle_name?': type('string').describe(''),
  'nick_name?': type('string').describe(
    'Common name for patient, should be used instead of first name if supplied.',
  ),
  'office_phone?': type('string').describe(''),
  'offices?': type(type('number.integer').describe(''))
    .array()
    .describe('IDs of every office this patient has been to'),
  'patient_flags?': type(
    type({
      'archived?': type('boolean').describe(''),
      'color?': type('string').describe(''),
      'created_at?': type('string').describe(''),
      'doctor?': type('number.integer').describe('ID of doctor who owns the flag'),
      'id?': type('number.integer').describe(''),
      'name?': type('string').describe(''),
      'priority?': type('number.integer').describe(''),
      'updated_at?': type('string').describe(''),
    }).describe('Array of patien flag type objects'),
  )
    .array()
    .describe('Possible patient flag type that can be attached to the patient'),
  'patient_flags_attached?': type(
    type({
      'archived?': type('boolean').describe(''),
      'created_at?': type('string').describe(''),
      'flag_text?': type('string').describe('Description of the patient flag'),
      'flag_type?': type('number.integer').describe(
        'ID of the associated `/api/patient_flag_types` object',
      ),
      'id?': type('number.integer').describe(''),
      'updated_at?': type('string').describe(''),
    }).describe('Array of patient flag objects'),
  )
    .array()
    .describe('Patient flags attached to the patient'),
  'patient_payment_profile?': type
    .enumerated(
      '',
      'Cash',
      'Insurance',
      'Insurance Out of Network',
      'Auto Accident',
      "Worker's Comp",
    )
    .describe(
      'One of `""`, `"Cash"`, `"Insurance"`, `"Insurance Out of Network"`, `"Auto Accident"` or `"Worker\'s Comp"`.<br>**Note:** Patient must already have either `primary_insurance` or `secondary_insurance` or new `primary_insurance` or `secondary_insurance` is passed in request if `Insurance`, `Auto Accident` or `Worker\'s Comp` payment profiles are chosen.',
    ),
  'patient_photo?': type('string').describe(''),
  'patient_photo_date?': type('string').describe('Cannot be passed without `patient_photo`'),
  'patient_status?': type("'A' | 'I' | 'D'").describe(
    'One of `"A"` (active), `"I"` (inactive), `"D"` (inactive-deceased)',
  ),
  'preferred_language?': type(
    "'blank' | 'eng' | 'zho' | 'fra' | 'ita' | 'jpn' | 'por' | 'rus' | 'spa' | 'other' | 'unknown' | 'declined'",
  ).describe('Use ISO 639 alpha-3 codes'),
  'primary_care_physician?': type('string').describe('Referring doctor for this patient'),
  'primary_insurance?': type({
    'insurance_claim_office_number?': type('string').describe('Insurance office phone number'),
    'insurance_company?': type('string').describe(''),
    'insurance_group_name?': type('string').describe(''),
    'insurance_group_number?': type('string').describe(''),
    'insurance_id_number?': type('string').describe(''),
    'insurance_payer_id?': type('string').describe(''),
    'insurance_plan_name?': type('string').describe('Name of insurance plan.'),
    'insurance_plan_type?': type
      .enumerated(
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
      )
      .describe(''),
    'is_subscriber_the_patient?': type('boolean').describe(
      "True if the insurance policy is under patient's own name. Defaults to true",
    ),
    'patient_relationship_to_subscriber?': type
      .enumerated(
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
      )
      .describe('HCFA/1500 individual relationship code'),
    'photo_back?': type('string').describe('Photo of back of insurance card'),
    'photo_front?': type('string').describe('Photo of front of insurance card'),
    'subscriber_address?': type('string').describe(''),
    'subscriber_city?': type('string').describe(''),
    'subscriber_country?': type
      .enumerated(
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
      )
      .describe('Two-letter country code'),
    'subscriber_date_of_birth?': type('string').describe(''),
    'subscriber_first_name?': type('string').describe(''),
    'subscriber_gender?': type("'' | 'Male' | 'Female' | 'Other' | 'UNK' | 'ASKU'").describe(
      'One of `"Male"` or `"Female"`',
    ),
    'subscriber_last_name?': type('string').describe(''),
    'subscriber_middle_name?': type('string').describe(''),
    'subscriber_social_security?': type('string').describe(''),
    'subscriber_state?': type
      .enumerated(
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
      )
      .describe('Two-letter state code'),
    'subscriber_suffix?': type('string').describe('E.g. `"II"` or `"III"`'),
    'subscriber_zip_code?': type('string').describe(''),
  }).describe(
    '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
  ),
  'race?': type(
    "'blank' | 'indian' | 'asian' | 'black' | 'hawaiian' | 'white' | 'other' | 'declined'",
  ).describe(
    'One of `"blank"`, `"indian"`, `"asian"`, `"black"`, `"hawaiian"`, `"white"` or `"declined"`',
  ),
  'referring_doctor?': type({
    'address?': type('string').describe(''),
    'email?': type('string').describe(''),
    'fax?': type('string').describe('Should follow format "xxx-xx-xxxx"'),
    'first_name?': type('string').describe(''),
    'last_name?': type('string').describe(''),
    'middle_name?': type('string').describe(''),
    'npi?': type('string').describe(''),
    'phone?': type('string').describe('Should follow format "xxx-xx-xxxx"'),
    'provider_number?': type('string').describe(''),
    'provider_qualifier?': type("'' | '0B' | '1G' | 'G2'").describe(
      "Can be one of following, `''`, `'0B'`(State License #), `'1G'`(Provider UPIN #), `'G2'`(Provider Commercial #)",
    ),
    'specialty?': type
      .enumerated(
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
      )
      .describe(
        "Can be one of following, `''`, `'Acupuncture'`, `'Advanced Practice Midwife'`, `'Aesthetic Medicine'`, `'Aesthetician'`, `'Allergist/Immunologist'`, `'Anesthesiologist'`, `'Cardiac Electrophysiologist'`, `'Cardiologist'`, `'Cardiothoracic Surgeon'`, `'Child/Adolescent Psychiatry'`, `'Chiropractor'`, `'Clinical Social Worker'`, `'Colorectal Surgeon'`, `'Correactology'`, `'Cosmetic Medicine'`, `'Counselor Mental Health'`, `'Counselor Professional'`, `'Counselor'`, `'Dentist'`, `'Diabetology'`, `'Dermatologist'`, `'Diagnostic Medical Sonographer'`, `'Dietitian, Registered'`, `'Ear-Nose-Throat Specialist (ENT)'`, `'Emergency Medicine Physician'`, `'Endocrinologist'`, `'Endodontist'`, `'Epidemiologist'`, `'Family Practitioner'`, `'Gastroenterologist'`, `'General Practice'`, `'General Surgeon'`, `'Geneticist'`, `'Geriatrician'`, `'Gerontologist'`, `'Gynecologist (no OB)'`, `'Gynegologic Oncologist'`, `'Hand Surgeon'`, `'Hematologist'`, `'Home Care'`, `'Hospice'`, `'Hospitalist'`, `'Infectious Disease Specialist'`, `'Integrative and Functional Medicine'`, `'Integrative Medicine'`, `'Internist'`, `'Interventional Radiology'`, `'Laboratory Medicine Specialist'`, `'Laser Surgery'`, `'Massage Therapist'`, `'Naturopathic Physician'`, `'Neonatologist'`, `'Nephrologist'`, `'Neurologist'`, `'Neuropsychology'`, `'Neurosurgeon'`, `'Not Actively Practicing'`, `'Nuclear Medicine Specialist'`, `'Nurse Practitioner'`, `'Nursing'`, `'Nutritionist'`, `'Obstetrician/Gynecologist'`, `'Occupational Medicine'`, `'Occupational Therapist'`, `'Oncologist'`, `'Ophthalmologist'`, `'Optometrist'`, `'Oral Surgeon'`, `'Orofacial Pain'`, `'Orthodontist'`, `'Orthopedic Surgeon'`, `'Orthotist'`, `'Other'`, `'Pain Management Specialist'`, `'Pathologist'`, `'Pediatric Dentist'`, `'Pediatric Gastroenterology'`, `'Pediatric Surgeon'`, `'Pediatrician'`, `'Perinatologist'`, `'Periodontist'`, `'Physical Medicine and Rehab Specialist'`, `'Physical Therapist'`, `'Physician Assistant'`, `'Plastic Surgeon'`, `'Podiatrist'`, `'Preventive-Aging Medicine'`, `'Preventive Medicine/Occupational-Environmental Medicine'`, `'Primary Care Physician'`, `'Prosthetist'`, `'Prosthodontist'`, `'Psychiatrist'`, `'Psychologist'`, `'Public Health Professional'`, `'Pulmonologist'`, `'Radiation Oncologist'`, `'Radiologist'`, `'Registered Nurse'`, `'Religious Nonmedical Practitioner'`, `'Reproductive Endocrinologist'`, `'Reproductive Medicine'`, `'Rheumatologist'`, `'Sleep Medicine'`, `'Speech-Language Pathologist'`, `'Sports Medicine Specialist'`, `'Urologist'`, `'Urgent Care'`, `'Vascular Surgeon'`",
      ),
    'suffix?': type('string').describe(''),
  }).describe(''),
  'referring_source?': type('string').describe('Referring source.'),
  'responsible_party_email?': type('string').describe(''),
  'responsible_party_name?': type('string').describe(''),
  'responsible_party_phone?': type('string').describe(''),
  'responsible_party_relation?': type('string').describe(''),
  'secondary_insurance?': type({
    'insurance_claim_office_number?': type('string').describe('Insurance office phone number'),
    'insurance_company?': type('string').describe(''),
    'insurance_group_name?': type('string').describe(''),
    'insurance_group_number?': type('string').describe(''),
    'insurance_id_number?': type('string').describe(''),
    'insurance_payer_id?': type('string').describe(''),
    'insurance_plan_name?': type('string').describe('Name of insurance plan.'),
    'insurance_plan_type?': type
      .enumerated(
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
      )
      .describe(''),
    'is_subscriber_the_patient?': type('boolean').describe(
      "True if the insurance policy is under patient's own name. Defaults to true",
    ),
    'patient_relationship_to_subscriber?': type
      .enumerated(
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
      )
      .describe('HCFA/1500 individual relationship code'),
    'photo_back?': type('string').describe('Photo of back of insurance card'),
    'photo_front?': type('string').describe('Photo of front of insurance card'),
    'subscriber_address?': type('string').describe(''),
    'subscriber_city?': type('string').describe(''),
    'subscriber_country?': type
      .enumerated(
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
      )
      .describe('Two-letter country code'),
    'subscriber_date_of_birth?': type('string').describe(''),
    'subscriber_first_name?': type('string').describe(''),
    'subscriber_gender?': type("'' | 'Male' | 'Female' | 'Other' | 'UNK' | 'ASKU'").describe(
      'One of `"Male"` or `"Female"`',
    ),
    'subscriber_last_name?': type('string').describe(''),
    'subscriber_middle_name?': type('string').describe(''),
    'subscriber_social_security?': type('string').describe(''),
    'subscriber_state?': type
      .enumerated(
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
      )
      .describe('Two-letter state code'),
    'subscriber_suffix?': type('string').describe('E.g. `"II"` or `"III"`'),
    'subscriber_zip_code?': type('string').describe(''),
  }).describe(
    '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
  ),
  'social_security_number?': type('string').describe(''),
  'state?': type('string').describe('Two-letter abbreviation'),
  'tertiary_insurance?': type({
    'insurance_claim_office_number?': type('string').describe('Insurance office phone number'),
    'insurance_company?': type('string').describe(''),
    'insurance_group_name?': type('string').describe(''),
    'insurance_group_number?': type('string').describe(''),
    'insurance_id_number?': type('string').describe(''),
    'insurance_payer_id?': type('string').describe(''),
    'insurance_plan_name?': type('string').describe('Name of insurance plan.'),
    'insurance_plan_type?': type
      .enumerated(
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
      )
      .describe(''),
    'is_subscriber_the_patient?': type('boolean').describe(
      "True if the insurance policy is under patient's own name. Defaults to true",
    ),
    'patient_relationship_to_subscriber?': type
      .enumerated(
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
      )
      .describe('HCFA/1500 individual relationship code'),
    'photo_back?': type('string').describe('Photo of back of insurance card'),
    'photo_front?': type('string').describe('Photo of front of insurance card'),
    'subscriber_address?': type('string').describe(''),
    'subscriber_city?': type('string').describe(''),
    'subscriber_country?': type
      .enumerated(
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
      )
      .describe('Two-letter country code'),
    'subscriber_date_of_birth?': type('string').describe(''),
    'subscriber_first_name?': type('string').describe(''),
    'subscriber_gender?': type("'' | 'Male' | 'Female' | 'Other' | 'UNK' | 'ASKU'").describe(
      'One of `"Male"` or `"Female"`',
    ),
    'subscriber_last_name?': type('string').describe(''),
    'subscriber_middle_name?': type('string').describe(''),
    'subscriber_social_security?': type('string').describe(''),
    'subscriber_state?': type
      .enumerated(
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
      )
      .describe('Two-letter state code'),
    'subscriber_suffix?': type('string').describe('E.g. `"II"` or `"III"`'),
    'subscriber_zip_code?': type('string').describe(''),
  }).describe(
    '**Warning:** Changing insurance information may make past appointments unbillable. Insurance data is also **unvalidated**; you should use the [`/api/insurances`](#apiinsurances) endpoint to find the appropriate insurance payer.',
  ),
  'updated_at?': type('string').describe(''),
  'workers_comp_insurance?': type({
    'property_and_casualty_agency_claim_number?': type('string').describe(''),
    'workers_comp_carrier_code?': type('string').describe(''),
    'workers_comp_case_number?': type('string').describe(''),
    'workers_comp_company?': type('string').describe(''),
    'workers_comp_date_of_accident?': type('string').describe(''),
    'workers_comp_group_name?': type('string').describe(''),
    'workers_comp_group_number?': type('string').describe(''),
    'workers_comp_notes?': type('string').describe(''),
    'workers_comp_payer_address?': type('string').describe(''),
    'workers_comp_payer_city?': type('string').describe(''),
    'workers_comp_payer_id?': type('string').describe(''),
    'workers_comp_payer_state?': type
      .enumerated(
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
      )
      .describe(''),
    'workers_comp_payer_zip?': type('string').describe(''),
    'workers_comp_state_of_occurrence?': type
      .enumerated(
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
      )
      .describe(''),
    'workers_comp_wcb?': type('string').describe(''),
    'workers_comp_wcb_rating_code?': type('string').describe(''),
  }).describe(''),
  'zip_code?': type('string').describe(''),
})

export type Patient = typeof PatientSchema.infer

export const PatientAllergySchema = type({
  'description?': type('string').describe('Description of the allergy, such as `"Cat hair"`'),
  doctor: type('number.integer').describe('Id of the doctor who diagnosed the allergy'),
  'id?': type('number.integer').describe(''),
  'notes?': type('string').describe('Any additional notes from the provider'),
  patient: type('number.integer').describe(''),
  'reaction?': type('string').describe(
    'Short description of the patient\'s allergic reaction, such as `"Hives"`',
  ),
  'rxnorm?': type('string').describe(
    'If the allergy is a drug allergy, this is the RxNorm code of the drug',
  ),
  'snomed_reaction?': type
    .enumerated(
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
    )
    .describe(
      'SNOMED code for the reaction. For possible SnoMED codes, please see [this link from PHIN VADS](https://phinvads.cdc.gov/vads/ViewValueSet.action?id=896AABB4-5ACD-DE11-913D-0015173D1785)',
    ),
  'status?': type("'active' | 'inactive'").describe(
    'One of `"active"`, `"inactive"`. If absent in `POST`, default to `"active"`',
  ),
})

export type PatientAllergy = typeof PatientAllergySchema.infer

export const PatientAmendmentSchema = type({
  amendment_file: type('string').describe(
    "A PDF file containing the amended information for the patient's record",
  ),
  amendment_name: type('string').describe(''),
  'appointment?': type('number.integer').describe(
    'ID of the appointment to which the amendment applies, if any. If present, the `amendment_file` will be appended to the clinical note for this appointment.',
  ),
  'comments?': type('string').describe(''),
  doctor: type('number.integer').describe('ID of the doctor who owns the amendment'),
  'id?': type('number.integer').describe(''),
  patient: type('number.integer').describe('ID of the patient to whom the amendment applies'),
})

export type PatientAmendment = typeof PatientAmendmentSchema.infer

export const PatientCommunicationSchema = type({
  'code?': type('string').describe('Code from different code system'),
  'code_system?': type('string').describe('Can be `SNOMEDCT`, `LOINC`'),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'effective_time?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe(''),
  patient: type('number.integer').describe(''),
  'value_code?': type('string').describe(
    'Code from different code system represent communication value',
  ),
  'value_code_system?': type('string').describe('Can be `SNOMEDCT`, `ICD10CM`, `LOINC`'),
  'value_name?': type('string').describe('Description of value'),
})

export type PatientCommunication = typeof PatientCommunicationSchema.infer

export const PatientDrugSchema = type({
  'appointment?': type('number.integer').describe(
    'Appointment ID corresponding to the initial prescription',
  ),
  'date_prescribed?': type('string').describe(''),
  'date_started_taking?': type('string').describe(''),
  'date_stopped_taking?': type('string').describe(''),
  'daw?': type('boolean').describe(
    'If true, the prescription should be dispensed as written and not substituted',
  ),
  'dispense_quantity?': type('number').describe(''),
  doctor: type('number.integer').describe('Prescribing doctor ID'),
  'dosage_quantity?': type('string').describe(
    'Please note, this used to be an decimal field, you can still pass decimal value to it. Or you can pass in some formatted string if needed.',
  ),
  'dosage_units?': type('string').describe(''),
  'frequency?': type('string').describe('Frequency pf administration'),
  'id?': type('number.integer').describe(''),
  'indication?': type('string').describe(''),
  'name?': type('string').describe(''),
  'ndc?': type('string').describe(''),
  'notes?': type('string').describe('Any additional notes from the provider'),
  'number_refills?': type('number.integer').describe(''),
  'order_status?': type(
    "'' | 'Ordered' | 'Administered during visit' | 'Electronic eRx Sent' | 'Phoned into Pharmacy' | 'Faxed to Pharmacy' | 'Paper Rx' | 'Prescription Printed' | 'Discontinued' | 'Prescribed by other Dr' | 'Over the Counter'",
  ).describe(
    'One of `""`, `"Ordered"`, `"Administered during visit"`, `"Electronic eRx Sent"`, `"Phoned into Pharmacy"`, `"Faxed to Pharmacy"`, `"Paper Rx"`, `"Prescription Printed"`, `"Discontinued"`, `"Prescribed by other Dr"` or `"Over the Counter"`. If omitted in writing, default to `""`',
  ),
  patient: type('number.integer').describe(''),
  'pharmacy_note?': type('string').describe(''),
  'prn?': type('boolean').describe('If `True`, the medication should be taken when necessary'),
  'route?': type('string').describe('Route of administration'),
  'rxnorm?': type('string').describe('RxNorm code for the medication'),
  'signature_note?': type('string').describe(''),
  'status?': type("'active' | 'inactive'").describe(
    'If present, one of `"active"` or `"inactive"`. If omitted in writing, default to `"active"`',
  ),
})

export type PatientDrug = typeof PatientDrugSchema.infer

export const PatientFlagTypeSchema = type({
  'archived?': type('boolean').describe(
    'Indicates the flag type is soft-deleted and should not be used',
  ),
  'color?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe('Doctor who owns the flag type'),
  'id?': type('number.integer').describe(''),
  name: type('string').describe('Name of the patient flag type'),
  'priority?': type('number.integer').describe('Priority of the flag type'),
  'updated_at?': type('string').describe(''),
})

export type PatientFlagType = typeof PatientFlagTypeSchema.infer

export const PatientInterventionSchema = type({
  'code?': type('string').describe('Code from different code system'),
  'code_system?': type('string').describe('Can be `SNOMEDCT`, `HCPCS`, `CPT`, `ICD10CM`'),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'effective_time?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe('Description of intervention'),
  patient: type('number.integer').describe(''),
  'value_code?': type('string').describe(
    'Code from different code system represent intervention value',
  ),
  'value_code_system?': type('string').describe('Can be `SNOMEDCT`, `ICD10CM`, `LOINC`'),
  'value_name?': type('string').describe('Description of value'),
})

export type PatientIntervention = typeof PatientInterventionSchema.infer

export const PatientLabResultSetSchema = type({
  'created_at?': type('string').describe(''),
  'date_test_performed?': type('string').describe('Date of lab test.'),
  'doctor_comments?': type('string').describe('Comment from the doctor on lab result.'),
  'doctor_signoff?': type('boolean').describe(
    'Check this box when the doctor has reviewed the lab result and taken appropriate action.',
  ),
  'id?': type('number.integer').describe(''),
  'lab_abnormal_flag?': type
    .enumerated(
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
    )
    .describe('HL7 codified abnormal flag for the result.'),
  'lab_imported_from_ccr?': type('string').describe(
    'Imported CCR document that contains lab results.',
  ),
  'lab_normal_range?': type('string').describe(''),
  'lab_normal_range_units?': type('string').describe(''),
  'lab_order_status?': type(
    "'' | 'Order Entered' | 'Discontinued' | 'In Progress' | 'Results Received' | 'Results Reviewed with Patient' | 'Paper Order'",
  ).describe('Status of the lab order.'),
  'lab_result_value?': type('string').describe(''),
  'lab_result_value_as_float?': type('number').describe(''),
  'lab_result_value_units?': type('string').describe(''),
  'loinc_code?': type('string').describe(''),
  ordering_doctor: type('number.integer').describe(''),
  patient: type('number.integer').describe(''),
  'scanned_in_result?': type('string').describe('Scanned in PDF for this lab result (optional).'),
  'title?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type PatientLabResultSet = typeof PatientLabResultSetSchema.infer

export const PatientMessageSchema = type({
  'attachments?': type(
    type({
      'attachment?': type('string').describe(''),
      'created_at?': type('string').describe(''),
      'doctor?': type('number.integer').describe(''),
      'updated_at?': type('string').describe(''),
    }).describe(''),
  )
    .array()
    .describe(''),
  'body?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  'message?': type('string').describe(''),
  patient: type('number.integer').describe(''),
  subject: type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type PatientMessage = typeof PatientMessageSchema.infer

export const PatientPhysicalExamSchema = type({
  'code?': type('string').describe('Code from different code system'),
  'code_system?': type('string').describe('Can be `SNOMEDCT`, `LOINC`'),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'effective_time?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe('Description of physical exam'),
  patient: type('number.integer').describe(''),
  'value_code?': type('string').describe(
    'Code from different code system represent physical exam value',
  ),
  'value_code_system?': type('string').describe('Can be `SNOMEDCT`, `ICD10CM`, `LOINC`'),
  'value_name?': type('string').describe('Description of value'),
})

export type PatientPhysicalExam = typeof PatientPhysicalExamSchema.infer

export const PatientProblemSchema = type({
  'date_changed?': type('string').describe(''),
  'date_diagnosis?': type('string').describe(''),
  'date_onset?': type('string').describe(''),
  'description?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'icd_code?': type('string').describe('ICD9 or ICD10 code for the problem'),
  'icd_version?': type("'9' | '10'").describe(
    'Either `9` or `10`. If omitted in writing, default to 10.',
  ),
  'id?': type('number.integer').describe(''),
  'info_url?': type('string').describe(
    'External URL with more information about the problem, intended for patient education',
  ),
  'name?': type('string').describe('Name of the problem'),
  'notes?': type('string').describe('Any additional notes by the provider'),
  patient: type('number.integer').describe(''),
  'snomed_ct_code?': type('string').describe('SnoMED code for the problem'),
  'status?': type("'active' | 'inactive' | 'resolved'").describe(
    'Either `active`, `inactive` or `resolved`. If omitted in writing, default to `active`',
  ),
})

export type PatientProblem = typeof PatientProblemSchema.infer

export const PatientRiskAssessmentSchema = type({
  'code?': type('string').describe(''),
  'code_system?': type('string').describe(''),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'effective_time?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe(''),
  patient: type('number.integer').describe(''),
  'value_code?': type('string').describe(''),
  'value_code_system?': type('string').describe(''),
  'value_name?': type('string').describe(''),
})

export type PatientRiskAssessment = typeof PatientRiskAssessmentSchema.infer

export const PatientVaccineRecordSchema = type({
  'administered_at?': type('number.integer').describe(
    'ID of `/api/offices` where the administration happened',
  ),
  'administered_by?': type('string').describe('ID of `/api/users` who performs the administration'),
  'administration_start?': type('string').describe('Datetime when the administration starts'),
  'amount?': type('number').describe('Amount of vaccine administered'),
  'comments?': type('string').describe(''),
  'completion_status?': type("'CP' | 'RE' | 'NA' | 'PA'").describe(
    'Vaccination status, can be `CP`(Complete), `RE`(Refused), `NA`(Not administered), `PA`(Partially administered)',
  ),
  'consent_form?': type('number.integer').describe('Consent form related with vaccine record'),
  'cpt_code?': type('string').describe('Vaccine cpt code'),
  'created_at?': type('string').describe(''),
  cvx_code: type('string').describe('Vaccine cvx code'),
  'doses?': type(
    type({
      'id?': type('number.integer').describe(''),
      'max_age_months?': type('number.integer').describe(''),
      'min_age_months?': type('number.integer').describe(''),
      'title?': type('string').describe(''),
    }).describe('Vaccine dose ID'),
  )
    .array()
    .describe('Vaccine dose IDs received in consent form signed hook'),
  'entered_by?': type('string').describe('ID of user who created the record'),
  'funding_eligibility?': type("'V01' | 'V02' | 'V03' | 'V04' | 'V05' | 'V07'").describe(
    'The funding program that should pay for a given immunization',
  ),
  'id?': type('number.integer').describe(''),
  name: type('string').describe(''),
  'next_dose_date?': type('string').describe('Date for next dose of vaccine'),
  'observed_immunity?': type
    .enumerated(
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
    )
    .describe(''),
  'ordering_doctor?': type('number.integer').describe(''),
  patient: type('number.integer').describe(''),
  'record_source?': type("'00' | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08'").describe(
    '',
  ),
  'route?': type('string').describe(''),
  'site?': type('string').describe(''),
  'units?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
  'vaccine_inventory?': type('number.integer').describe(
    'ID of `/api/vaccine_inventories` the vaccine is from',
  ),
  'vis?': type('string').describe('Related vaccine information statement'),
})

export type PatientVaccineRecord = typeof PatientVaccineRecordSchema.infer

export const PhoneCallLogSchema = type({
  'appointment?': type('number.integer').describe('Appointment related with the phone call log'),
  'archived?': type('boolean').describe('If this phone call log is archived or not'),
  'author?': type('string').describe('Author of post.'),
  'cash_charged?': type('number').describe('Amount of cash needs to be charged'),
  'created_at?': type('string').describe(''),
  doctor: type('number.integer').describe(''),
  'duration?': type('number.integer').describe('Duration of the phone call'),
  'id?': type('number.integer').describe(''),
  'message?': type('string').describe('Additional message for the phone call'),
  patient: type('number.integer').describe(''),
  'scheduled_time?': type('string').describe(
    'Date of phone call, if `appointment` is set, this field will be set as the `scheduled_time` of that appointment',
  ),
  'title?': type('string').describe('Title of this log'),
  'type?': type('string').describe('Type of phone call log'),
  'updated_at?': type('string').describe(''),
})

export type PhoneCallLog = typeof PhoneCallLogSchema.infer

export const PrescriptionMessageSchema = type({
  'created_at?': type('string').describe(''),
  'doctor?': type('number.integer').describe(''),
  'id?': type('number.integer').describe(''),
  'json_data?': type('string').describe(
    'Data sent along with `NewRx`, `RefillRequest`, and `RefillResponses` messages. The format varies, but most likely it will contain `BenefitsCoordination` section with insurance info and `MedicationPrescribed` with medication info. `Patient`, `Pharmacy`, and `Prescriber` are also usually present.',
  ),
  'message_direction?': type("'I' | 'O'").describe(
    'Possible values are `Outgoing` and `Incoming`.',
  ),
  'message_status?': type('string').describe(
    'Message status for Incoming and Outgoing values. Success message for message_type are: `NewRx` : `Sent`, `RefillRequest` : `Received`, `RefillResponse` : `Sent`.',
  ),
  'message_type?': type('string').describe(
    'Possible values are `NewRx` for outgoing new prescriptions, `RefillRequest` for incoming refill requests, `RefillResponse` for outgoing refill responses, `Error` for incoming errors, `Status` and `Verify` for incoming status reports from Surescripts.',
  ),
  'parent_message?': type('string').describe(
    'Refers to the parent message, used for refill responses and incoming error/status reports.',
  ),
  'patient?': type('number.integer').describe('An optional field which refers to a patient.'),
  'pharmacy?': type('string').describe('NCPDPID allocated #ID of the Pharmacy'),
})

export type PrescriptionMessage = typeof PrescriptionMessageSchema.infer

export const ReminderProfileSchema = type({
  doctor: type('number.integer').describe(
    'Doctor who created the profile. Other doctors in the practice group may have access to their profiles',
  ),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe(''),
  reminders: type(
    type({
      'amount?': type('number.integer').describe(''),
      'type?': type("'email' | 'sms' | 'phone' | 'auto_call'").describe(
        'One of `"email"`, `"sms"` or `"auto_call"`',
      ),
      'unit?': type("'minutes' | 'hours' | 'days' | 'weeks'").describe(
        'One of `"email"`, `"sms"` or `"auto_call"`',
      ),
    }).describe('Array of reminders'),
  )
    .array()
    .describe('Reminders set in the profile'),
})

export type ReminderProfile = typeof ReminderProfileSchema.infer

export const ScannedClinicalDocumentSchema = type({
  'archived?': type('boolean').describe('`DELETE` operation will set this field to `true`'),
  date: type('string').describe(''),
  description: type('string').describe(''),
  doctor: type('number.integer').describe('ID of the doctor who owns the document'),
  document: type('string').describe(
    "When creating, if you receive response as 201, but this field is `null`, please send a `GET` request with the created object's ID to retrieve the updated file URL",
  ),
  'id?': type('number.integer').describe(''),
  'metatags?': type('string').describe(
    'Array of tags represented as string. This should be quoted--e.g. `\'["a", "b"]\'`--since this endpoint requires `multipart/form-data` encoding',
  ),
  patient: type('number.integer').describe('ID of the patient the document concerns'),
  'updated_at?': type('string').describe(''),
})

export type ScannedClinicalDocument = typeof ScannedClinicalDocumentSchema.infer

export const SoapNoteCustomReportSchema = type({
  'archived?': type('boolean').describe(
    'Indicates that the doctor has soft-deleted this template, and will not use it for future appointments',
  ),
  'clinical_note_fields?': type(
    type({
      'allowed_values?': type(type('string').describe('')).array().describe(''),
      'archived?': type('boolean').describe(
        'Indicates that the field has been soft-deleted by the doctor',
      ),
      'clinical_note_template?': type('number.integer').describe(''),
      'data_type?': type('string').describe(
        'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
      ),
      'name?': type('string').describe(''),
      'required?': type('boolean').describe(
        'Indicates that a note should not be locked unless a value is provided for this field',
      ),
    }).describe('Array of field objects'),
  )
    .array()
    .describe('clinical note fields'),
  'doctor?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'is_onpatient?': type('boolean').describe(''),
  'is_persistent?': type('boolean').describe(
    'If this is true, this report will be the same across all notes',
  ),
  'name?': type('string').describe(''),
  'order?': type({
    'on_complete_note?': type('number.integer').describe('Order of the template on complete notes'),
    'on_ipad?': type('number.integer').describe('Order of the template on iPad'),
  }).describe('Order of templates'),
  'updated_at?': type('string').describe(''),
})

export type SoapNoteCustomReport = typeof SoapNoteCustomReportSchema.infer

export const SoapNoteLineItemFieldTypeSchema = type({
  'allowed_values?': type(type('string').describe('Value option'))
    .array()
    .describe(
      'Value options the field type relies on if applicable, otherwise it will be an empty array',
    ),
  'archived?': type('boolean').describe(
    'Indicates that the field has been soft-deleted by the doctor and will not be used in future notes',
  ),
  'clinical_note_template?': type('string').describe(
    'ID of the `/api/clinical_note_templates` object that the field belongs to',
  ),
  'comment?': type('string').describe('Comment'),
  'data_type?': type('string').describe(
    'One of `""`, `"Checkbox"`, `"NullCheckbox"`, `"String"`, `"TwoStrings"`, `"FreeDraw"`, `"Photo"`, `"Header"`, `"Subheader"`',
  ),
  'id?': type('number.integer').describe(''),
  'name?': type('string').describe(''),
  'required?': type('boolean').describe(
    'Indicates that a note should not be locked unless a value is provided for this field',
  ),
})

export type SoapNoteLineItemFieldType = typeof SoapNoteLineItemFieldTypeSchema.infer

export const SoapNoteLineItemFieldValueSchema = type({
  appointment: type('number.integer').describe('ID of appointment that the value applies to'),
  clinical_note_field: type('number.integer').describe(
    'ID of `/api/clinical_note_field_types` object that indicates type of the value',
  ),
  'created_at?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'updated_at?': type('string').describe(''),
  value: type('string').describe(
    'Value of the field. Interpretation varies by field type.\n`clinical_note_field.data_type` | Value | Description\n------------------------------- | ----- | -----------\n`"Header"` | string | \n`"SubHeader"` | string |\n`"String"` | string | If field is single/multiple select field, make sure value presents in allowed values set.\n`"TwoStrings"` | string | String is seperated by `"/"`\n`"NullCheckbox"` | string | Can be `"0"`, `"1"`, `"2"`, `"0"`-`Not selected`, `"1"`-`No`, `"2"`-`Yes`\n`"Checkbox"` | string | Can be `"True"`, `"False"`\n',
  ),
}).describe('Values entered by doctor when charting a particular appointment')

export type SoapNoteLineItemFieldValue = typeof SoapNoteLineItemFieldValueSchema.infer

export const TaskSchema = type({
  'archived?': type('boolean').describe(''),
  'assigned_by?': type('string').describe('ID of `/api/users/` who assigned the task'),
  'assignee_group?': type('number.integer').describe(
    'Either `assignee_user` or `assignee_group` should be set',
  ),
  'assignee_user?': type('string').describe(
    'Either `assignee_user` or `assignee_group` should be set',
  ),
  'associated_items?': type(
    type({
      'task?': type('number.integer').describe(''),
      'type?': type(
        "'Patient' | 'Appointment' | 'Lab order' | 'Document' | 'Message' | 'Lab document' | 'Lab result' | 'Communication'",
      ).describe(
        'Can be one of `"Appointment"`, `"Patient"`, `"Message"`, `"Document"`, `"Lab order"`',
      ),
      'value?': type('number.integer').describe('ID of the specified type object'),
    }).describe(''),
  )
    .array()
    .describe('Associated task items'),
  'category?': type('number.integer').describe(''),
  'created_at?': type('string').describe(''),
  'created_by?': type('string').describe('ID of `/api/users` who created the task'),
  'due_date?': type({ 'time?': type('string').describe('Due date time') }).describe(
    'When the task is due',
  ),
  'id?': type('number.integer').describe(''),
  'notes?': type(
    type({
      'archived?': type('boolean').describe(''),
      'created_at?': type('string').describe(''),
      'created_by?': type('string').describe(''),
      'id?': type('number.integer').describe(''),
      'task?': type('number.integer').describe('ID of `/api/tasks`'),
      'text?': type('string').describe(''),
      'updated_at?': type('string').describe(''),
    }).describe('Task note object'),
  )
    .array()
    .describe('Additional notes of the task'),
  'priority?': type("'10' | '20' | '30' | '40'").describe(
    'Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)',
  ),
  status: type('number.integer').describe(''),
  title: type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type Task = typeof TaskSchema.infer

export const TaskCategorySchema = type({
  'archived?': type('boolean').describe(''),
  'created_at?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'is_global?': type('string').describe(
    'Indicates that the category is a system wide (pre-defined) category',
  ),
  name: type('string').describe(''),
  practice_group: type('number.integer').describe(''),
  'updated_at?': type('string').describe(''),
})

export type TaskCategory = typeof TaskCategorySchema.infer

export const TaskNoteSchema = type({
  'archived?': type('boolean').describe('If the task note is archived or not'),
  'created_at?': type('string').describe(''),
  'created_by?': type('string').describe('ID of the `/api/users` who created the note'),
  'id?': type('number.integer').describe(''),
  task: type('number.integer').describe('ID of task this note is related with'),
  text: type('string').describe('Content of the task note'),
  'updated_at?': type('string').describe(''),
})

export type TaskNote = typeof TaskNoteSchema.infer

export const TaskStatusSchema = type({
  'archived?': type('boolean').describe(''),
  'created_at?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  name: type('string').describe(''),
  practice_group: type('number.integer').describe(''),
  'status_category?': type("'O' | 'P' | 'H' | 'C'").describe(
    'Can be one of the following `O`(open), `P`(In progress), `H`(On hold), `C`(Complete), default to `O`(Open)',
  ),
  'task_category?': type('number.integer').describe('ID of `/api/task_categories`'),
  'updated_at?': type('string').describe(''),
})

export type TaskStatus = typeof TaskStatusSchema.infer

export const TaskTemplateSchema = type({
  'archived?': type('boolean').describe(''),
  'created_at?': type('string').describe(''),
  'default_assignee_group?': type('number.integer').describe(''),
  'default_assignee_user?': type('string').describe(''),
  'default_category?': type('number.integer').describe(''),
  'default_due_date_offset?': type('string').describe(
    'Offset due date, format should follow `"[DD] [HH:[MM:]]ss[.uuuuuu]"`',
  ),
  'default_note?': type('string').describe(''),
  'default_priority?': type("'10' | '20' | '30' | '40'").describe(
    'Can be one of the following 10(Low), 20(Medium), 30(High), 40(Urgent)',
  ),
  'default_status?': type('number.integer').describe(''),
  'default_title?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  name: type('string').describe(''),
  'practice_group?': type('string').describe(''),
  'updated_at?': type('string').describe(''),
})

export type TaskTemplate = typeof TaskTemplateSchema.infer

export const UserProfileSchema = type({
  'doctor?': type('string').describe(
    "For staff members, this is their primary physician's ID. For doctors, it is their own ID.",
  ),
  'id?': type('string').describe(''),
  'is_doctor?': type('string').describe('Mutually exclusive with `is_staff`'),
  'is_staff?': type('string').describe('Mutually exclusive with `is_doctor`'),
  'permissions?': type('string').describe('Permissions the user has.'),
  'practice_group?': type('string').describe(
    'The ID of the practice group this user belongs to. This can be used to identify users in the same practice.',
  ),
  'username?': type('string').describe(''),
})

export type UserProfile = typeof UserProfileSchema.infer

export const UserProfilesGroupSchema = type({
  'archived?': type('boolean').describe('Group is archived or not'),
  'created_at?': type('string').describe(''),
  'id?': type('number.integer').describe(''),
  'members?': type(type('string').describe('ID of `/api/users`'))
    .array()
    .describe('Users in this user group.'),
  'name?': type('string').describe(''),
  'practice_group?': type('string').describe('Practice group this user group belongs to'),
  'updated_at?': type('string').describe(''),
})

export type UserProfilesGroup = typeof UserProfilesGroupSchema.infer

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
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientAllergySchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiAllergiesHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientAllergySchema['~standard'] },
})

export const getApiAllergiesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientAllergySchema['~standard'] },
})

export const putApiAllergiesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiAllergiesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiAmendmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientAmendmentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiAmendmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientAmendmentSchema['~standard'] },
})

export const getApiAmendmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientAmendmentSchema['~standard'] },
})

export const putApiAmendmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiAmendmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiAmendmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiAppointmentProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AppointmentProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiAppointmentProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': AppointmentProfileSchema['~standard'] },
})

export const getApiAppointmentProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': AppointmentProfileSchema['~standard'] },
})

export const putApiAppointmentProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiAppointmentProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiAppointmentProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiAppointmentTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AppointmentTemplateSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiAppointmentTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': AppointmentTemplateSchema['~standard'] },
})

export const getApiAppointmentTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': AppointmentTemplateSchema['~standard'] },
})

export const putApiAppointmentTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiAppointmentTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiAppointmentTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiAppointmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AppointmentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiAppointmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': AppointmentSchema['~standard'] },
})

export const getApiAppointmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': AppointmentSchema['~standard'] },
})

export const putApiAppointmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
})

export const deleteApiAppointmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiAppointmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiBillingProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(BillingProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiBillingProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': BillingProfileSchema['~standard'] },
})

export const getApiCarePlansHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'plan_type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CarePlanSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiCarePlansIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'plan_type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CarePlanSchema['~standard'] },
})

export const getApiCareTeamMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CareTeamMemberSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiCareTeamMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CareTeamMemberSchema['~standard'] },
})

export const getApiClaimBillingNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ClaimBillingNotesSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiClaimBillingNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ClaimBillingNotesSchema['~standard'] },
})

export const getApiClaimBillingNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ClaimBillingNotesSchema['~standard'] },
})

export const getApiClinicalNoteFieldTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(SoapNoteLineItemFieldTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiClinicalNoteFieldTypesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': SoapNoteLineItemFieldTypeSchema['~standard'] },
})

export const getApiClinicalNoteFieldValuesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(SoapNoteLineItemFieldValueSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiClinicalNoteFieldValuesHandler = defineHandler({
  query: {
    '~standard': type({
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': SoapNoteLineItemFieldValueSchema['~standard'] },
})

export const getApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': SoapNoteLineItemFieldValueSchema['~standard'] },
})

export const putApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiClinicalNoteFieldValuesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiClinicalNoteTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(SoapNoteCustomReportSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiClinicalNoteTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': SoapNoteCustomReportSchema['~standard'] },
})

export const getApiClinicalNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ClinicalNoteSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiClinicalNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': ClinicalNoteSchema['~standard'] },
})

export const getApiCommLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PhoneCallLogSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiCommLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PhoneCallLogSchema['~standard'] },
})

export const getApiCommLogsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PhoneCallLogSchema['~standard'] },
})

export const putApiCommLogsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiCommLogsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiConsentFormsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ConsentFormSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiConsentFormsHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ConsentFormSchema['~standard'] },
})

export const getApiConsentFormsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ConsentFormSchema['~standard'] },
})

export const putApiConsentFormsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiConsentFormsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const postApiConsentFormsIdApplyToAppointmentHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const postApiConsentFormsIdUnapplyFromAppointmentHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiCustomAppointmentFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomAppointmentFieldTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiCustomAppointmentFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CustomAppointmentFieldTypeSchema['~standard'] },
})

export const getApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CustomAppointmentFieldTypeSchema['~standard'] },
})

export const putApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiCustomAppointmentFieldsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiCustomDemographicsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomPatientFieldTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiCustomDemographicsHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CustomPatientFieldTypeSchema['~standard'] },
})

export const getApiCustomDemographicsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CustomPatientFieldTypeSchema['~standard'] },
})

export const putApiCustomDemographicsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiCustomDemographicsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiCustomInsurancePlanNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomInsurancePlanNameSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiCustomInsurancePlanNamesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CustomInsurancePlanNameSchema['~standard'] },
})

export const getApiCustomVitalsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomVitalTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiCustomVitalsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CustomVitalTypeSchema['~standard'] },
})

export const getApiDoctorsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DoctorSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiDoctorsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': DoctorSchema['~standard'] },
})

export const getApiDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ScannedClinicalDocumentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ScannedClinicalDocumentSchema['~standard'] },
})

export const getApiDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ScannedClinicalDocumentSchema['~standard'] },
})

export const putApiDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiEligibilityChecksHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment_date?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'query_date_range?': type('string').describe(''),
      'appointment_date_range?': type('string').describe(''),
      'query_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CoverageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiEligibilityChecksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment_date?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'query_date_range?': type('string').describe(''),
      'appointment_date_range?': type('string').describe(''),
      'query_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CoverageSchema['~standard'] },
})

export const getApiEobsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(EOBObjectSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiEobsHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': EOBObjectSchema['~standard'] },
})

export const getApiEobsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': EOBObjectSchema['~standard'] },
})

export const getApiFeeSchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'code?': type('string').describe(''),
      'code_type?': type('string').describe(''),
      'since?': type('string').describe(''),
      'payer_id?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DoctorFeeScheduleSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiFeeSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'code?': type('string').describe(''),
      'code_type?': type('string').describe(''),
      'since?': type('string').describe(''),
      'payer_id?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': DoctorFeeScheduleSchema['~standard'] },
})

export const getApiImplantableDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ImplantableDeviceSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiImplantableDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ImplantableDeviceSchema['~standard'] },
})

export const getApiInsurancesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      payer_type: type('string').describe(''),
      'term?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(InsuranceSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiInsurancesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      payer_type: type('string').describe(''),
      'term?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': InsuranceSchema['~standard'] },
})

export const getApiInventoryCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(InventoryCategorySchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiInventoryCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': InventoryCategorySchema['~standard'] },
})

export const getApiInventoryVaccinesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'status?': type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(InventoryVaccineSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiInventoryVaccinesHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': InventoryVaccineSchema['~standard'] },
})

export const getApiInventoryVaccinesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': InventoryVaccineSchema['~standard'] },
})

export const getApiLabDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LabOrderDocumentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiLabDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabOrderDocumentSchema['~standard'] },
})

export const getApiLabDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabOrderDocumentSchema['~standard'] },
})

export const putApiLabDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiLabDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiLabDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiLabOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LabOrderSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiLabOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabOrderSchema['~standard'] },
})

export const getApiLabOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabOrderSchema['~standard'] },
})

export const putApiLabOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiLabOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiLabOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiLabOrdersSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LabOrderSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiLabOrdersSummaryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabOrderSchema['~standard'] },
})

export const getApiLabResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LabResultSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiLabResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabResultSchema['~standard'] },
})

export const getApiLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabResultSchema['~standard'] },
})

export const putApiLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiLabTestsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LabTestSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiLabTestsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabTestSchema['~standard'] },
})

export const getApiLabTestsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LabTestSchema['~standard'] },
})

export const putApiLabTestsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiLabTestsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiLabTestsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiLineItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(BillingLineItemSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiLineItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': BillingLineItemSchema['~standard'] },
})

export const getApiLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': BillingLineItemSchema['~standard'] },
})

export const putApiLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
})

export const deleteApiLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiMedicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientDrugSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiMedicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientDrugSchema['~standard'] },
})

export const getApiMedicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientDrugSchema['~standard'] },
})

export const putApiMedicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiMedicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiMedicationsIdAppendToPharmacyNoteHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DoctorMessageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': DoctorMessageSchema['~standard'] },
})

export const getApiMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': DoctorMessageSchema['~standard'] },
})

export const putApiMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    })['~standard'],
  },
})

export const deleteApiMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiOfficesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(OfficeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiOfficesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': OfficeSchema['~standard'] },
})

export const putApiOfficesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiOfficesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const postApiOfficesIdAddExamRoomHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': OfficeSchema['~standard'] },
})

export const getApiPatientCommunicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientCommunicationSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientCommunicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientCommunicationSchema['~standard'] },
})

export const getApiPatientCommunicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientCommunicationSchema['~standard'] },
})

export const putApiPatientCommunicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientCommunicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientFlagTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientFlagTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientFlagTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientFlagTypeSchema['~standard'] },
})

export const getApiPatientFlagTypesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientFlagTypeSchema['~standard'] },
})

export const putApiPatientFlagTypesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientFlagTypesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientInterventionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientInterventionSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientInterventionsHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientInterventionSchema['~standard'] },
})

export const getApiPatientInterventionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientInterventionSchema['~standard'] },
})

export const putApiPatientInterventionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientInterventionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientLabResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientLabResultSetSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientLabResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientLabResultSetSchema['~standard'] },
})

export const getApiPatientLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientLabResultSetSchema['~standard'] },
})

export const putApiPatientLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiPatientLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientLabResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientMessageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientMessageSchema['~standard'] },
})

export const getApiPatientMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientMessageSchema['~standard'] },
})

export const putApiPatientMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientPaymentLogHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CashPaymentLogSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiPatientPaymentLogIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CashPaymentLogSchema['~standard'] },
})

export const getApiPatientPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CashPaymentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CashPaymentSchema['~standard'] },
})

export const getApiPatientPaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': CashPaymentSchema['~standard'] },
})

export const getApiPatientPhysicalExamsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientPhysicalExamSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientPhysicalExamsHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientPhysicalExamSchema['~standard'] },
})

export const getApiPatientPhysicalExamsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientPhysicalExamSchema['~standard'] },
})

export const putApiPatientPhysicalExamsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientPhysicalExamsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientRiskAssessmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientRiskAssessmentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientRiskAssessmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientRiskAssessmentSchema['~standard'] },
})

export const getApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientRiskAssessmentSchema['~standard'] },
})

export const putApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientRiskAssessmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientVaccineRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientVaccineRecordSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientVaccineRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientVaccineRecordSchema['~standard'] },
})

export const getApiPatientVaccineRecordsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientVaccineRecordSchema['~standard'] },
})

export const putApiPatientVaccineRecordsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiPatientVaccineRecordsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiPatientsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientsHandler = defineHandler({
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientSchema['~standard'] },
})

export const getApiPatientsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientSchema['~standard'] },
})

export const putApiPatientsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
})

export const deleteApiPatientsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiPatientsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiPatientsIdCcdaHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientSchema['~standard'] },
})

export const postApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientSchema['~standard'] },
})

export const deleteApiPatientsIdOnpatientAccessHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiPatientsIdQrda1Handler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiPatientsSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiPatientsSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientSchema['~standard'] },
})

export const getApiPatientsSummaryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientSchema['~standard'] },
})

export const putApiPatientsSummaryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    })['~standard'],
  },
})

export const deleteApiPatientsSummaryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiPatientsSummaryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiPrescriptionMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'parent_message?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PrescriptionMessageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiPrescriptionMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'parent_message?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PrescriptionMessageSchema['~standard'] },
})

export const getApiProblemsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PatientProblemSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiProblemsHandler = defineHandler({
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientProblemSchema['~standard'] },
})

export const getApiProblemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': PatientProblemSchema['~standard'] },
})

export const putApiProblemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiProblemsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiProceduresHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(BillingLineItemSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiProceduresIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': BillingLineItemSchema['~standard'] },
})

export const getApiReminderProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ReminderProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiReminderProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ReminderProfileSchema['~standard'] },
})

export const getApiReminderProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': ReminderProfileSchema['~standard'] },
})

export const putApiReminderProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const deleteApiReminderProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiReminderProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiSublabsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LabVendorLocationSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiSublabsHandler = defineHandler({
  response: { '~standard': LabVendorLocationSchema['~standard'] },
})

export const getApiSublabsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
    })['~standard'],
  },
  response: { '~standard': LabVendorLocationSchema['~standard'] },
})

export const putApiSublabsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
    })['~standard'],
  },
})

export const deleteApiSublabsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
    })['~standard'],
  },
})

export const patchApiSublabsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
    })['~standard'],
  },
})

export const getApiTaskCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TaskCategorySchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiTaskCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
  response: { '~standard': TaskCategorySchema['~standard'] },
})

export const getApiTaskCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
  response: { '~standard': TaskCategorySchema['~standard'] },
})

export const putApiTaskCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
})

export const patchApiTaskCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
})

export const getApiTaskNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TaskNoteSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiTaskNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': TaskNoteSchema['~standard'] },
})

export const getApiTaskNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': TaskNoteSchema['~standard'] },
})

export const putApiTaskNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiTaskNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiTaskStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TaskStatusSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiTaskStatusesHandler = defineHandler({
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
  response: { '~standard': TaskStatusSchema['~standard'] },
})

export const getApiTaskStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
  response: { '~standard': TaskStatusSchema['~standard'] },
})

export const putApiTaskStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
})

export const patchApiTaskStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: { '~standard': type({ 'since?': type('string').describe('') })['~standard'] },
})

export const getApiTaskTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TaskTemplateSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiTaskTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': TaskTemplateSchema['~standard'] },
})

export const getApiTaskTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': TaskTemplateSchema['~standard'] },
})

export const putApiTaskTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const patchApiTaskTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
})

export const getApiTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TaskSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const postApiTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const getApiTasksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const putApiTasksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
    })['~standard'],
  },
})

export const patchApiTasksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
    })['~standard'],
  },
})

export const getApiTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'line_item?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'posted_date?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(LineItemTransactionSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'line_item?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'posted_date?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': LineItemTransactionSchema['~standard'] },
})

export const getApiUserGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(UserProfilesGroupSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiUserGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': UserProfilesGroupSchema['~standard'] },
})

export const getApiUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(UserProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result')['~standard'],
  },
})

export const getApiUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('') })['~standard'] },
  query: {
    '~standard': type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    })['~standard'],
  },
  response: { '~standard': UserProfileSchema['~standard'] },
})
