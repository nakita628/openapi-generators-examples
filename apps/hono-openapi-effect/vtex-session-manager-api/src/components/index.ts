import { Schema } from 'effect'

export const CountrySchema = Schema.Struct({ value: Schema.String })
  .annotate({ jsonSchemaExamples: [{ value: 'BR' }] })
  .annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const PostalCodeSchema = Schema.Struct({ value: Schema.String })
  .annotate({ jsonSchemaExamples: [{ value: '12345' }] })
  .annotate({ identifier: 'PostalCode' })

export type PostalCode = Schema.Schema.Type<typeof PostalCodeSchema>

export const PublicSchema = Schema.Struct({ country: CountrySchema, postalCode: PostalCodeSchema })
  .annotate({ jsonSchemaExamples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] })
  .annotate({ identifier: 'Public' })

export type Public = Schema.Schema.Type<typeof PublicSchema>

export const CreatenewsessionRequestSchema = Schema.Struct({ public: PublicSchema })
  .annotate({
    jsonSchemaExamples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  })
  .annotate({ identifier: 'CreatenewsessionRequest' })

export type CreatenewsessionRequest = Schema.Schema.Type<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = Schema.Struct({ value: Schema.String })
  .annotate({ jsonSchemaExamples: [{ value: 'patched' }] })
  .annotate({ identifier: 'NewValue' })

export type NewValue = Schema.Schema.Type<typeof NewValueSchema>

export const Public1Schema = Schema.Struct({ newValue: NewValueSchema })
  .annotate({ jsonSchemaExamples: [{ newValue: { value: 'patched' } }] })
  .annotate({ identifier: 'Public1' })

export type Public1 = Schema.Schema.Type<typeof Public1Schema>

export const EditsessionRequestSchema = Schema.Struct({ public: Public1Schema })
  .annotate({ jsonSchemaExamples: [{ public: { newValue: { value: 'patched' } } }] })
  .annotate({ identifier: 'EditsessionRequest' })

export type EditsessionRequest = Schema.Schema.Type<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = Schema.Struct({
  public: PublicSchema,
})
  .annotate({
    jsonSchemaExamples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  })
  .annotate({ identifier: 'ModifysessiongettingspecificparametersRequest' })

export type ModifysessiongettingspecificparametersRequest = Schema.Schema.Type<
  typeof ModifysessiongettingspecificparametersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
