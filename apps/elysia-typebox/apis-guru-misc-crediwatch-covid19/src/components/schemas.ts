import { t } from 'elysia'

export const GetStatusSchema = t.Object(
  {
    answered_by: t.Optional(t.String({ title: 'Answered By', default: 'Not Available' })),
    error: t.Optional(t.String({ title: 'Error', default: 'Call cant be placed' })),
    option_selected: t.Optional(t.String({ title: 'Option Selected', default: ['Not Available'] })),
    phone_number: t.Optional(t.String({ title: 'Phone Number', default: ['Not Available'] })),
    previously_verified_at: t.Optional(
      t.String({ title: 'Previously Verified At', default: ['Not Available'] }),
    ),
    progress: t.Optional(t.String({ title: 'Progress', default: 'Not Available' })),
    token: t.Optional(t.String({ title: 'Token', default: 'Not Available' })),
  },
  { title: 'GetStatus' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const PlaceCallSchema = t.Object(
  {
    answered_by: t.Optional(t.String({ title: 'Answered By', default: 'Not Available' })),
    error: t.Optional(t.String({ title: 'Error', default: 'Call cant be placed' })),
    option_selected: t.Optional(t.String({ title: 'Option Selected', default: ['Not Available'] })),
    phone_number: t.Optional(t.String({ title: 'Phone Number', default: ['Not Available'] })),
    previously_verified_at: t.Optional(
      t.String({ title: 'Previously Verified At', default: ['Not Available'] }),
    ),
    progress: t.Optional(t.String({ title: 'Progress', default: 'Not Available' })),
    token: t.Optional(t.String({ title: 'Token', default: 'Not Available' })),
  },
  { title: 'PlaceCall' },
)

export const VerifyNameMetaSchema = t.Object(
  {
    job_id: t.Optional(t.String({ title: 'Job Id', default: '111111111111111111111111' })),
    job_time: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Job Time', default: 24 })),
    query: t.String({ title: 'Query' }),
  },
  { title: 'VerifyNameMeta' },
)

export const StatusCallSchema = t.Object(
  { data: GetStatusSchema, meta: VerifyNameMetaSchema },
  { title: 'StatusCall' },
)

export const VerifyNameDataSchema = t.Object(
  {
    business_name: t.Optional(t.String({ title: 'Business Name', default: 'Not Available' })),
    city: t.Optional(t.String({ title: 'City', default: 'Not Available' })),
    department_code_and_type: t.Optional(
      t.Array(t.String(), { title: 'Department Code And Type', default: [] }),
    ),
    entity_type: t.Optional(t.String({ title: 'Entity Type', default: 'Not Available' })),
    is_gstn_verified: t.Optional(t.Boolean({ title: 'Is Gstn Verified', default: false })),
    nature_of_business: t.Optional(
      t.Array(t.String(), { title: 'Nature Of Business', default: [] }),
    ),
    pincode: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Pincode', default: 999999 }),
    ),
    registration_date: t.Optional(
      t.String({ title: 'Registration Date', default: 'Not Available' }),
    ),
    registration_type: t.Optional(
      t.String({ title: 'Registration Type', default: 'Not Available' }),
    ),
    state: t.Optional(t.String({ title: 'State', default: 'Not Available' })),
  },
  { title: 'VerifyNameData' },
)

export const VerifyNameSchema = t.Object(
  { data: t.Array(VerifyNameDataSchema, { title: 'Data' }), meta: VerifyNameMetaSchema },
  { title: 'VerifyName' },
)

export const VerifyPhoneSchema = t.Object(
  { data: PlaceCallSchema, meta: VerifyNameMetaSchema },
  { title: 'VerifyPhone' },
)
