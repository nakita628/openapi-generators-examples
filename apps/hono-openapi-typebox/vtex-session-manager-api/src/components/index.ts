import { Type, type Static } from 'typebox'

export const CountrySchema = Type.Object(
  { value: Type.String() },
  { ref: 'Country', examples: [{ value: 'BR' }] },
)

export type Country = Static<typeof CountrySchema>

export const PostalCodeSchema = Type.Object(
  { value: Type.String() },
  { ref: 'PostalCode', examples: [{ value: '12345' }] },
)

export type PostalCode = Static<typeof PostalCodeSchema>

export const PublicSchema = Type.Object(
  { country: CountrySchema, postalCode: PostalCodeSchema },
  { ref: 'Public', examples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] },
)

export type Public = Static<typeof PublicSchema>

export const CreatenewsessionRequestSchema = Type.Object(
  { public: PublicSchema },
  {
    ref: 'CreatenewsessionRequest',
    examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  },
)

export type CreatenewsessionRequest = Static<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = Type.Object(
  { value: Type.String() },
  { ref: 'NewValue', examples: [{ value: 'patched' }] },
)

export type NewValue = Static<typeof NewValueSchema>

export const Public1Schema = Type.Object(
  { newValue: NewValueSchema },
  { ref: 'Public1', examples: [{ newValue: { value: 'patched' } }] },
)

export type Public1 = Static<typeof Public1Schema>

export const EditsessionRequestSchema = Type.Object(
  { public: Public1Schema },
  { ref: 'EditsessionRequest', examples: [{ public: { newValue: { value: 'patched' } } }] },
)

export type EditsessionRequest = Static<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = Type.Object(
  { public: PublicSchema },
  {
    ref: 'ModifysessiongettingspecificparametersRequest',
    examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  },
)

export type ModifysessiongettingspecificparametersRequest = Static<
  typeof ModifysessiongettingspecificparametersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
