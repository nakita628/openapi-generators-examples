import { Type, type Static } from 'typebox'

export const GetStatusSchema = Type.Object(
  {
    answered_by: Type.Optional(Type.String({ default: 'Not Available' })),
    error: Type.Optional(Type.String({ default: 'Call cant be placed' })),
    option_selected: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
    previously_verified_at: Type.Optional(Type.String()),
    progress: Type.Optional(Type.String({ default: 'Not Available' })),
    token: Type.Optional(Type.String({ default: 'Not Available' })),
  },
  { ref: 'GetStatus' },
)

export type GetStatus = Static<typeof GetStatusSchema>

export const ValidationErrorSchema = Type.Object(
  { loc: Type.Array(Type.String()), msg: Type.String(), type: Type.String() },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const PlaceCallSchema = Type.Object(
  {
    answered_by: Type.Optional(Type.String({ default: 'Not Available' })),
    error: Type.Optional(Type.String({ default: 'Call cant be placed' })),
    option_selected: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
    previously_verified_at: Type.Optional(Type.String()),
    progress: Type.Optional(Type.String({ default: 'Not Available' })),
    token: Type.Optional(Type.String({ default: 'Not Available' })),
  },
  { ref: 'PlaceCall' },
)

export type PlaceCall = Static<typeof PlaceCallSchema>

export const VerifyNameMetaSchema = Type.Object(
  {
    job_id: Type.Optional(Type.String({ default: '111111111111111111111111' })),
    job_time: Type.Optional(Type.Integer({ default: 24 })),
    query: Type.String(),
  },
  { ref: 'VerifyNameMeta' },
)

export type VerifyNameMeta = Static<typeof VerifyNameMetaSchema>

export const StatusCallSchema = Type.Object(
  { data: GetStatusSchema, meta: VerifyNameMetaSchema },
  { ref: 'StatusCall' },
)

export type StatusCall = Static<typeof StatusCallSchema>

export const VerifyNameDataSchema = Type.Object(
  {
    business_name: Type.Optional(Type.String({ default: 'Not Available' })),
    city: Type.Optional(Type.String({ default: 'Not Available' })),
    department_code_and_type: Type.Optional(Type.Array(Type.String(), { default: [] })),
    entity_type: Type.Optional(Type.String({ default: 'Not Available' })),
    is_gstn_verified: Type.Optional(Type.Boolean({ default: false })),
    nature_of_business: Type.Optional(Type.Array(Type.String(), { default: [] })),
    pincode: Type.Optional(Type.Integer({ default: 999999 })),
    registration_date: Type.Optional(Type.String({ default: 'Not Available' })),
    registration_type: Type.Optional(Type.String({ default: 'Not Available' })),
    state: Type.Optional(Type.String({ default: 'Not Available' })),
  },
  { ref: 'VerifyNameData' },
)

export type VerifyNameData = Static<typeof VerifyNameDataSchema>

export const VerifyNameSchema = Type.Object(
  { data: Type.Array(VerifyNameDataSchema), meta: VerifyNameMetaSchema },
  { ref: 'VerifyName' },
)

export type VerifyName = Static<typeof VerifyNameSchema>

export const VerifyPhoneSchema = Type.Object(
  { data: PlaceCallSchema, meta: VerifyNameMetaSchema },
  { ref: 'VerifyPhone' },
)

export type VerifyPhone = Static<typeof VerifyPhoneSchema>
