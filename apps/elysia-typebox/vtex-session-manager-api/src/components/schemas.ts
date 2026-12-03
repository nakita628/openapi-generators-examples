import { t } from 'elysia'

export const CountrySchema = t.Object(
  { value: t.String() },
  { example: { value: 'BR' }, title: 'Country' },
)

export const PostalCodeSchema = t.Object(
  { value: t.String() },
  { example: { value: '12345' }, title: 'PostalCode' },
)

export const PublicSchema = t.Object(
  { country: CountrySchema, postalCode: PostalCodeSchema },
  { example: { country: { value: 'BR' }, postalCode: { value: '12345' } }, title: 'Public' },
)

export const CreatenewsessionRequestSchema = t.Object(
  { public: PublicSchema },
  {
    example: { public: { country: { value: 'BR' }, postalCode: { value: '12345' } } },
    title: 'CreatenewsessionRequest',
  },
)

export const NewValueSchema = t.Object(
  { value: t.String() },
  { example: { value: 'patched' }, title: 'NewValue' },
)

export const Public1Schema = t.Object(
  { newValue: NewValueSchema },
  { example: { newValue: { value: 'patched' } }, title: 'Public' },
)

export const EditsessionRequestSchema = t.Object(
  { public: Public1Schema },
  { example: { public: { newValue: { value: 'patched' } } }, title: 'EditsessionRequest' },
)

export const ModifysessiongettingspecificparametersRequestSchema = t.Object(
  { public: PublicSchema },
  {
    example: { public: { country: { value: 'BR' }, postalCode: { value: '12345' } } },
    title: 'ModifysessiongettingspecificparametersRequest',
  },
)
