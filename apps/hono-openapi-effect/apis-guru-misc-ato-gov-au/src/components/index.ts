import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ResourceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
)
  .annotate({
    description: 'The resource ID. Defaults to UUID v4',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
  })
  .annotate({ identifier: 'resourceId' })

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const AddressIdSchema = (() => {
  const M0 = ResourceIdSchema
  const M1 = Schema.String
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'addressId' })

export type AddressId = Schema.Schema.Type<typeof AddressIdSchema>

export const AddressSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city.', jsonSchemaExamples: ['Canberra'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country.', jsonSchemaExamples: ['Australia'] }),
  ),
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    AddressIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  line1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The address line 1.', jsonSchemaExamples: ['Level 7'] }),
  ),
  line2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address line 2.',
      jsonSchemaExamples: ['21 Genge Street'],
    }),
  ),
  line3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The address line 3.', jsonSchemaExamples: [''] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address name.',
      jsonSchemaExamples: ['Kembery Building'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal code.', jsonSchemaExamples: ['2601'] }),
  ),
  suburb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The suburb.', jsonSchemaExamples: ['Civic'] }),
  ),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Address resource.' })
  .annotate({ identifier: 'address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const TypeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The scheme value description.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The scheme value.' })),
})
  .annotate({ description: 'The Type resource.' })
  .annotate({ identifier: 'type' })

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const AddressTypeSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'address-type' })

export type AddressType = Schema.Schema.Type<typeof AddressTypeSchema>

export const BusinessNameSchema = Schema.Struct({
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  lifecycleState: Schema.Literals([
    'Approved',
    'Expired',
    'Issued',
    'Pending Approval',
    'Suspended',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Pending Approval')))
    .annotate({ description: "The business name's lifecycle state." }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The business name.',
      jsonSchemaExamples: ['XYZ Technology Ventures'],
    }),
  ),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Business Name resource.' })
  .annotate({ identifier: 'business-name' })

export type BusinessName = Schema.Schema.Type<typeof BusinessNameSchema>

export const BusinessNameLifecycleStateSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'business-name-lifecycle-state' })

export type BusinessNameLifecycleState = Schema.Schema.Type<typeof BusinessNameLifecycleStateSchema>

export const ElectronicAddressSchema = Schema.Struct({
  areaCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The area code, for example, "02".',
      jsonSchemaExamples: ['02'],
    }),
  ),
  countryPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country prefix, for example, "61".',
      jsonSchemaExamples: ['61'],
    }),
  ),
  electronicAddressType: Schema.Literals(['Email', 'Fax', 'Landline', 'Mobile', 'Website'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Landline')))
    .annotate({ description: 'The electronic address type.' }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
      jsonSchemaExamples: [''],
    }),
  ),
  extension: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The extension number, for example, "4453".',
      jsonSchemaExamples: [''],
    }),
  ),
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    AddressIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number, for example, "62164453".',
      jsonSchemaExamples: ['62164453'],
    }),
  ),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The website address, for example, "https://ato.gov.au".',
      jsonSchemaExamples: [''],
    }),
  ),
})
  .annotate({ description: 'The Electronic Address resource.' })
  .annotate({ identifier: 'electronic-address' })

export type ElectronicAddress = Schema.Schema.Type<typeof ElectronicAddressSchema>

export const ElectronicAddressTypeSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'electronic-address-type' })

export type ElectronicAddressType = Schema.Schema.Type<typeof ElectronicAddressTypeSchema>

export const ErrorDetailsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code.', jsonSchemaExamples: ['NullValue'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['Family name must not be null'],
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error target.',
      jsonSchemaExamples: ['familyName'],
    }),
  ),
}).annotate({ identifier: 'error-details' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const FailedPreconditionSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code.', jsonSchemaExamples: ['400'] }),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['Request can not be executed in the current system state'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error status.',
      jsonSchemaExamples: ['FAILED_PRECONDITION'],
    }),
  ),
}).annotate({ identifier: 'failed-precondition' })

export type FailedPrecondition = Schema.Schema.Type<typeof FailedPreconditionSchema>

export const GenderSchema = Schema.Struct({
  gender: Schema.optionalKey(Schema.String.annotate({ description: 'The gender.' })),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
})
  .annotate({ description: 'The Gender resource.' })
  .annotate({ identifier: 'gender' })

export type Gender = Schema.Schema.Type<typeof GenderSchema>

export const IndividualAddressSchema = (() => {
  const M0 = AddressSchema
  const M1 = Schema.Struct({
    addressType: Schema.Literals([
      'Mailing',
      'Principal Place of Business',
      'Principal Place of Residence',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('Principal Place of Residence')))
      .annotate({ description: 'The address type.' }),
    fromDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    toDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        jsonSchemaExamples: [''],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'individual-address' })

export type IndividualAddress = Schema.Schema.Type<typeof IndividualAddressSchema>

export const PartyIdSchema = (() => {
  const M0 = ResourceIdSchema
  const M1 = Schema.String
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'partyId' })

export type PartyId = Schema.Schema.Type<typeof PartyIdSchema>

export const IndividualNameSchema = Schema.Struct({
  direction: Schema.Literals(['left-to-right', 'right-to-left'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('left-to-right')))
    .annotate({ description: "The direction used to render the individual's name." }),
  familyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The individual's family name.",
      jsonSchemaExamples: ['Ferguson'],
    }),
  ),
  formalSalutation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The individual\'s formal salutation, for example, "Mr William Smith".',
      jsonSchemaExamples: ['Mr Robert Ferguson'],
    }),
  ),
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The individual's given name.",
      jsonSchemaExamples: ['Robert'],
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  informalSalutation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The individual\'s informal salutation, for example, "Bill".',
      jsonSchemaExamples: ['Rob'],
    }),
  ),
  middleName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The individual's middle name.",
      jsonSchemaExamples: ['James'],
    }),
  ),
  namePrefix: Schema.Literals(['Mr', 'Ms'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Mr')))
    .annotate({ description: "The individual's name prefix." }),
  nameSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The individual\'s name suffix, for example, "Jr" or "Sr".',
      jsonSchemaExamples: [''],
    }),
  ),
  nameType: Schema.Literals(['Alias', 'Principal Name'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Principal Name')))
    .annotate({ description: 'The name type.' }),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Individual Name resource.' })
  .annotate({ identifier: 'individual-name' })

export type IndividualName = Schema.Schema.Type<typeof IndividualNameSchema>

export const IndividualSchema = Schema.Struct({
  addresses: Schema.optionalKey(Schema.Array(IndividualAddressSchema)),
  dateOfBirth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
    jsonSchemaExamples: ['1979-01-13'],
  }),
  electronicAddresses: Schema.optionalKey(Schema.Array(ElectronicAddressSchema)),
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  gender: Schema.Literals(['Female', 'Male', 'Not Applicable', 'Not Known'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Male')))
    .annotate({ description: "The individual's gender." }),
  id: Schema.optionalKey(
    PartyIdSchema.annotate({ description: "The party's unique identifier.", readOnly: true }),
  ),
  names: Schema.optionalKey(Schema.Array(IndividualNameSchema)),
  placeOfBirth: Schema.String.annotate({
    description: "The individual's place of birth, for example, `Tamworth`.",
    jsonSchemaExamples: ['Tamworth'],
  }),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Individual resource.' })
  .annotate({ identifier: 'individual' })

export type Individual = Schema.Schema.Type<typeof IndividualSchema>

export const InvalidArgumentSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code.', jsonSchemaExamples: ['400'] }),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['The client specified an invalid argument'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error status.',
      jsonSchemaExamples: ['INVALID_ARGUMENT'],
    }),
  ),
}).annotate({ identifier: 'invalid-argument' })

export type InvalidArgument = Schema.Schema.Type<typeof InvalidArgumentSchema>

export const LegalEntityTypeSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'legal-entity-type' })

export type LegalEntityType = Schema.Schema.Type<typeof LegalEntityTypeSchema>

export const LicenseSchema = Schema.Struct({
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  licenseType: Schema.Literals(['Australian Financial Services License', 'License 2B'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Australian Financial Services License')))
    .annotate({ description: 'The license type.' }),
  lifecycleState: Schema.Literals([
    'Approved',
    'Expired',
    'Issued',
    'Pending Approval',
    'Suspended',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Pending Approval')))
    .annotate({ description: "The business name's lifecycle state." }),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The License resource.' })
  .annotate({ identifier: 'license' })

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const LicenseLifecycleStateSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'license-lifecycle-state' })

export type LicenseLifecycleState = Schema.Schema.Type<typeof LicenseLifecycleStateSchema>

export const LicenseTypeSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'license-type' })

export type LicenseType = Schema.Schema.Type<typeof LicenseTypeSchema>

export const NameDirectionSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'name-direction' })

export type NameDirection = Schema.Schema.Type<typeof NameDirectionSchema>

export const NamePrefixSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'name-prefix' })

export type NamePrefix = Schema.Schema.Type<typeof NamePrefixSchema>

export const NameTypeSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'name-type' })

export type NameType = Schema.Schema.Type<typeof NameTypeSchema>

export const NotFoundSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code.', jsonSchemaExamples: ['404'] }),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['The specified resource was not found'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error status.', jsonSchemaExamples: ['NOT_FOUND'] }),
  ),
}).annotate({ identifier: 'not-found' })

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const OrganisationAddressSchema = (() => {
  const M0 = AddressSchema
  const M1 = Schema.Struct({
    addressType: Schema.Literals(['Mailing', 'Principal Place of Business'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('Principal Place of Business')))
      .annotate({ description: 'The address type.' }),
    fromDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    toDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        jsonSchemaExamples: [''],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'organisation-address' })

export type OrganisationAddress = Schema.Schema.Type<typeof OrganisationAddressSchema>

export const OrganisationNameSchema = Schema.Struct({
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1928-03-03T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The organisation's name.",
      jsonSchemaExamples: ['321 Technology Ventures'],
    }),
  ),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Organisation Name resource.' })
  .annotate({ identifier: 'organisation-name' })

export type OrganisationName = Schema.Schema.Type<typeof OrganisationNameSchema>

export const RegisteredIdentifierSchema = Schema.Struct({
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The registered identifier.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  identifierType: Schema.Literals(['ACN', 'ABN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ACN')))
    .annotate({ description: 'The registered identifier type.' }),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Registered Identifier resource.' })
  .annotate({ identifier: 'registered-identifier' })

export type RegisteredIdentifier = Schema.Schema.Type<typeof RegisteredIdentifierSchema>

export const OrganisationSchema = Schema.Struct({
  addresses: Schema.optionalKey(Schema.Array(OrganisationAddressSchema)),
  electronicAddresses: Schema.optionalKey(Schema.Array(ElectronicAddressSchema)),
  establishmentDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
    jsonSchemaExamples: ['1928-03-03'],
  }),
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    PartyIdSchema.annotate({ description: "The party's unique identifier.", readOnly: true }),
  ),
  legalEntityType: Schema.Literals(['Company', 'Partnership', 'Trust', 'Joint Venture'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Company')))
    .annotate({ description: "The organisation's legal entity type." }),
  names: Schema.optionalKey(Schema.Array(OrganisationNameSchema)),
  registeredIdentifiers: Schema.optionalKey(Schema.Array(RegisteredIdentifierSchema)),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Organisation resource.' })
  .annotate({ identifier: 'organisation' })

export type Organisation = Schema.Schema.Type<typeof OrganisationSchema>

export const RoleIdSchema = (() => {
  const M0 = ResourceIdSchema
  const M1 = Schema.String
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'roleId' })

export type RoleId = Schema.Schema.Type<typeof RoleIdSchema>

export const PartyRoleSchema = Schema.Struct({
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: ['2016-01-13T09:05:06+10:00'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    RoleIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  partyRoleType: Schema.Literals(['Director', 'Employee', 'Member', 'Partner', 'Trustee'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Employee')))
    .annotate({ description: "The party's role type." }),
  relatedPartyId: PartyIdSchema.annotate({ description: "The related party's unique identifier." }),
  relatedPartyRoleType: Schema.Literals([
    'Association',
    'Company',
    'Employer',
    'Organisation',
    'Partnership',
    'Trust',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Employer')))
    .annotate({ description: "The related party's role type." }),
  relationshipType: Schema.Literals([
    'Directorship',
    'Employment',
    'Membership',
    'Partnership',
    'Trusteeship',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Employment')))
    .annotate({ description: 'The relationship type.' }),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      jsonSchemaExamples: [''],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The Party Role resource.' })
  .annotate({ identifier: 'party-role' })

export type PartyRole = Schema.Schema.Type<typeof PartyRoleSchema>

export const PermissionDeniedSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code.', jsonSchemaExamples: ['403'] }),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['The client does not have sufficient permission'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error status.',
      jsonSchemaExamples: ['PERMISSION_DENIED'],
    }),
  ),
}).annotate({ identifier: 'permission-denied' })

export type PermissionDenied = Schema.Schema.Type<typeof PermissionDeniedSchema>

export const RegisteredIdentifierTypeSchema = (() => {
  const M0 = TypeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'registered-identifier-type' })

export type RegisteredIdentifierType = Schema.Schema.Type<typeof RegisteredIdentifierTypeSchema>

export const RoleSchema = Schema.Struct({
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The resource's unique identifier.", readOnly: true }),
  ),
  reciprocalRole: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reciprocal role name.' }),
  ),
  reciprocalRoleDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reciprocal role description.' }),
  ),
  relationship: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relationship name.' }),
  ),
  role: Schema.optionalKey(Schema.String.annotate({ description: 'The role name.' })),
  roleDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The role description.' }),
  ),
})
  .annotate({ description: 'The Role Type resource.' })
  .annotate({ identifier: 'role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const UnauthenticatedSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code.', jsonSchemaExamples: ['401'] }),
  ),
  details: Schema.optionalKey(ErrorDetailsSchema),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['Request not authenticated due to missing, invalid, or expired token'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error status.',
      jsonSchemaExamples: ['UNAUTHENTICATED'],
    }),
  ),
}).annotate({ identifier: 'unauthenticated' })

export type Unauthenticated = Schema.Schema.Type<typeof UnauthenticatedSchema>

export const AddressIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ApiKeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DateOfBirthParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IdentifierParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PartyIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PlaceOfBirthParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProductIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RegisteredIdentifierParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RoleIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const LicenseRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(LicenseSchema)) } },
  description: 'License resource',
  required: true,
}
export const IndividualRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(IndividualSchema)) },
  },
  description: 'Individual resource',
  required: true,
}
export const AddressRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddressSchema)) } },
  description: 'Address resource',
  required: true,
}
export const BusinessNameRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BusinessNameSchema)) },
  },
  description: 'Business Name resource',
  required: true,
}
export const ElectronicAddressRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ElectronicAddressSchema)) },
  },
  description: 'Electronic Address resource',
  required: true,
}
export const PartyRoleRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartyRoleSchema)) } },
  description: 'Role resource',
  required: true,
}
export const OrganisationRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganisationSchema)) },
  },
  description: 'Organisation resource',
  required: true,
}

export const FailedPreconditionResponse = {
  description: 'Request can not be executed in the current system state',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(FailedPreconditionSchema)) },
  },
}
export const InvalidArgumentResponse = {
  description: 'The client specified an invalid argument',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentSchema)) },
  },
}
export const NotFoundResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) } },
}
export const PermissionDeniedResponse = {
  description: 'The client does not have sufficient permission',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PermissionDeniedSchema)) },
  },
}
export const UnauthenticatedResponse = {
  description: 'Request not authenticated due to missing, invalid, or expired token',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnauthenticatedSchema)) },
  },
}
