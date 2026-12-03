import * as v from 'valibot'

export const ResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(36)),
  v.description('The resource ID. Defaults to UUID v4'),
  v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const AddressIdSchema = v.intersect([ResourceIdSchema, v.string()])

export type AddressId = v.InferOutput<typeof AddressIdSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
      country: v.pipe(
        v.string(),
        v.description('The country.'),
        v.metadata({ examples: ['Australia'] }),
      ),
      fromDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
      id: v.pipe(
        AddressIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
      line1: v.pipe(
        v.string(),
        v.description('The address line 1.'),
        v.metadata({ examples: ['Level 7'] }),
      ),
      line2: v.pipe(
        v.string(),
        v.description('The address line 2.'),
        v.metadata({ examples: ['21 Genge Street'] }),
      ),
      line3: v.pipe(
        v.string(),
        v.description('The address line 3.'),
        v.metadata({ examples: [''] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The address name.'),
        v.metadata({ examples: ['Kembery Building'] }),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description('The postal code.'),
        v.metadata({ examples: ['2601'] }),
      ),
      suburb: v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
      toDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    }),
  ),
  v.description('The Address resource.'),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const TypeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The scheme value description.')),
      id: v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The scheme value.')),
    }),
  ),
  v.description('The Type resource.'),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const AddressTypeSchema = v.intersect([TypeSchema, v.object({})])

export type AddressType = v.InferOutput<typeof AddressTypeSchema>

export const BusinessNameSchema = v.pipe(
  v.object({
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    lifecycleState: v.pipe(
      v.optional(
        v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
        'Pending Approval',
      ),
      v.description("The business name's lifecycle state."),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The business name.'),
        v.metadata({ examples: ['XYZ Technology Ventures'] }),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The Business Name resource.'),
)

export type BusinessName = v.InferOutput<typeof BusinessNameSchema>

export const BusinessNameLifecycleStateSchema = v.intersect([TypeSchema, v.object({})])

export type BusinessNameLifecycleState = v.InferOutput<typeof BusinessNameLifecycleStateSchema>

export const ElectronicAddressSchema = v.pipe(
  v.object({
    areaCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The area code, for example, "02".'),
        v.metadata({ examples: ['02'] }),
      ),
    ),
    countryPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description('The country prefix, for example, "61".'),
        v.metadata({ examples: ['61'] }),
      ),
    ),
    electronicAddressType: v.pipe(
      v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
      v.description('The electronic address type.'),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
        v.metadata({ examples: [''] }),
      ),
    ),
    extension: v.optional(
      v.pipe(
        v.string(),
        v.description('The extension number, for example, "4453".'),
        v.metadata({ examples: [''] }),
      ),
    ),
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        AddressIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description('The number, for example, "62164453".'),
        v.metadata({ examples: ['62164453'] }),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The website address, for example, "https://ato.gov.au".'),
        v.metadata({ examples: [''] }),
      ),
    ),
  }),
  v.description('The Electronic Address resource.'),
)

export type ElectronicAddress = v.InferOutput<typeof ElectronicAddressSchema>

export const ElectronicAddressTypeSchema = v.intersect([TypeSchema, v.object({})])

export type ElectronicAddressType = v.InferOutput<typeof ElectronicAddressTypeSchema>

export const ErrorDetailsSchema = v.partial(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('The error code.'),
      v.metadata({ examples: ['NullValue'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['Family name must not be null'] }),
    ),
    target: v.pipe(
      v.string(),
      v.description('The error target.'),
      v.metadata({ examples: ['familyName'] }),
    ),
  }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const FailedPreconditionSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.description('The error code.'), v.metadata({ examples: ['400'] })),
    details: v.array(ErrorDetailsSchema),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['Request can not be executed in the current system state'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The error status.'),
      v.metadata({ examples: ['FAILED_PRECONDITION'] }),
    ),
  }),
)

export type FailedPrecondition = v.InferOutput<typeof FailedPreconditionSchema>

export const GenderSchema = v.pipe(
  v.partial(
    v.object({
      gender: v.pipe(v.string(), v.description('The gender.')),
      id: v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The Gender resource.'),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const IndividualAddressSchema = v.intersect([
  AddressSchema,
  v.object({
    addressType: v.pipe(
      v.optional(
        v.picklist(['Mailing', 'Principal Place of Business', 'Principal Place of Residence']),
        'Principal Place of Residence',
      ),
      v.description('The address type.'),
    ),
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
])

export type IndividualAddress = v.InferOutput<typeof IndividualAddressSchema>

export const PartyIdSchema = v.intersect([ResourceIdSchema, v.string()])

export type PartyId = v.InferOutput<typeof PartyIdSchema>

export const IndividualNameSchema = v.pipe(
  v.object({
    direction: v.pipe(
      v.optional(v.picklist(['left-to-right', 'right-to-left']), 'left-to-right'),
      v.description("The direction used to render the individual's name."),
    ),
    familyName: v.optional(
      v.pipe(
        v.string(),
        v.description("The individual's family name."),
        v.metadata({ examples: ['Ferguson'] }),
      ),
    ),
    formalSalutation: v.optional(
      v.pipe(
        v.string(),
        v.description('The individual\'s formal salutation, for example, "Mr William Smith".'),
        v.metadata({ examples: ['Mr Robert Ferguson'] }),
      ),
    ),
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    givenName: v.optional(
      v.pipe(
        v.string(),
        v.description("The individual's given name."),
        v.metadata({ examples: ['Robert'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    informalSalutation: v.optional(
      v.pipe(
        v.string(),
        v.description('The individual\'s informal salutation, for example, "Bill".'),
        v.metadata({ examples: ['Rob'] }),
      ),
    ),
    middleName: v.optional(
      v.pipe(
        v.string(),
        v.description("The individual's middle name."),
        v.metadata({ examples: ['James'] }),
      ),
    ),
    namePrefix: v.pipe(
      v.optional(v.picklist(['Mr', 'Ms']), 'Mr'),
      v.description("The individual's name prefix."),
    ),
    nameSuffix: v.optional(
      v.pipe(
        v.string(),
        v.description('The individual\'s name suffix, for example, "Jr" or "Sr".'),
        v.metadata({ examples: [''] }),
      ),
    ),
    nameType: v.pipe(
      v.optional(v.picklist(['Alias', 'Principal Name']), 'Principal Name'),
      v.description('The name type.'),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The Individual Name resource.'),
)

export type IndividualName = v.InferOutput<typeof IndividualNameSchema>

export const IndividualSchema = v.pipe(
  v.object({
    addresses: v.optional(v.array(IndividualAddressSchema)),
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
      ),
      v.metadata({ examples: ['1979-01-13'] }),
    ),
    electronicAddresses: v.optional(v.array(ElectronicAddressSchema)),
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    gender: v.pipe(
      v.optional(v.picklist(['Female', 'Male', 'Not Applicable', 'Not Known']), 'Male'),
      v.description("The individual's gender."),
    ),
    id: v.optional(
      v.pipe(
        PartyIdSchema,
        v.description("The party's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    names: v.optional(v.array(IndividualNameSchema)),
    placeOfBirth: v.pipe(
      v.string(),
      v.description("The individual's place of birth, for example, `Tamworth`."),
      v.metadata({ examples: ['Tamworth'] }),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The Individual resource.'),
)

export type Individual = v.InferOutput<typeof IndividualSchema>

export const InvalidArgumentSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.description('The error code.'), v.metadata({ examples: ['400'] })),
    details: v.array(ErrorDetailsSchema),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['The client specified an invalid argument'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The error status.'),
      v.metadata({ examples: ['INVALID_ARGUMENT'] }),
    ),
  }),
)

export type InvalidArgument = v.InferOutput<typeof InvalidArgumentSchema>

export const LegalEntityTypeSchema = v.intersect([TypeSchema, v.object({})])

export type LegalEntityType = v.InferOutput<typeof LegalEntityTypeSchema>

export const LicenseSchema = v.pipe(
  v.object({
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    licenseType: v.pipe(
      v.optional(
        v.picklist(['Australian Financial Services License', 'License 2B']),
        'Australian Financial Services License',
      ),
      v.description('The license type.'),
    ),
    lifecycleState: v.pipe(
      v.optional(
        v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
        'Pending Approval',
      ),
      v.description("The business name's lifecycle state."),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The License resource.'),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const LicenseLifecycleStateSchema = v.intersect([TypeSchema, v.object({})])

export type LicenseLifecycleState = v.InferOutput<typeof LicenseLifecycleStateSchema>

export const LicenseTypeSchema = v.intersect([TypeSchema, v.object({})])

export type LicenseType = v.InferOutput<typeof LicenseTypeSchema>

export const NameDirectionSchema = v.intersect([TypeSchema, v.object({})])

export type NameDirection = v.InferOutput<typeof NameDirectionSchema>

export const NamePrefixSchema = v.intersect([TypeSchema, v.object({})])

export type NamePrefix = v.InferOutput<typeof NamePrefixSchema>

export const NameTypeSchema = v.intersect([TypeSchema, v.object({})])

export type NameType = v.InferOutput<typeof NameTypeSchema>

export const NotFoundSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.description('The error code.'), v.metadata({ examples: ['404'] })),
    details: v.array(ErrorDetailsSchema),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['The specified resource was not found'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The error status.'),
      v.metadata({ examples: ['NOT_FOUND'] }),
    ),
  }),
)

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const OrganisationAddressSchema = v.intersect([
  AddressSchema,
  v.object({
    addressType: v.pipe(
      v.optional(
        v.picklist(['Mailing', 'Principal Place of Business']),
        'Principal Place of Business',
      ),
      v.description('The address type.'),
    ),
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
])

export type OrganisationAddress = v.InferOutput<typeof OrganisationAddressSchema>

export const OrganisationNameSchema = v.pipe(
  v.partial(
    v.object({
      fromDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1928-03-03T09:05:06+10:00'], readOnly: true }),
      ),
      id: v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The organisation's name."),
        v.metadata({ examples: ['321 Technology Ventures'] }),
      ),
      toDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    }),
  ),
  v.description('The Organisation Name resource.'),
)

export type OrganisationName = v.InferOutput<typeof OrganisationNameSchema>

export const RegisteredIdentifierSchema = v.pipe(
  v.object({
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    identifier: v.optional(
      v.pipe(
        v.string(),
        v.description('The registered identifier.'),
        v.metadata({ examples: ['123456789'] }),
      ),
    ),
    identifierType: v.pipe(
      v.optional(v.picklist(['ACN', 'ABN']), 'ACN'),
      v.description('The registered identifier type.'),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The Registered Identifier resource.'),
)

export type RegisteredIdentifier = v.InferOutput<typeof RegisteredIdentifierSchema>

export const OrganisationSchema = v.pipe(
  v.object({
    addresses: v.optional(v.array(OrganisationAddressSchema)),
    electronicAddresses: v.optional(v.array(ElectronicAddressSchema)),
    establishmentDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
      ),
      v.metadata({ examples: ['1928-03-03'] }),
    ),
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        PartyIdSchema,
        v.description("The party's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    legalEntityType: v.pipe(
      v.optional(v.picklist(['Company', 'Partnership', 'Trust', 'Joint Venture']), 'Company'),
      v.description("The organisation's legal entity type."),
    ),
    names: v.optional(v.array(OrganisationNameSchema)),
    registeredIdentifiers: v.optional(v.array(RegisteredIdentifierSchema)),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The Organisation resource.'),
)

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const RoleIdSchema = v.intersect([ResourceIdSchema, v.string()])

export type RoleId = v.InferOutput<typeof RoleIdSchema>

export const PartyRoleSchema = v.pipe(
  v.object({
    fromDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        RoleIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
    ),
    partyRoleType: v.pipe(
      v.optional(v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']), 'Employee'),
      v.description("The party's role type."),
    ),
    relatedPartyId: v.pipe(PartyIdSchema, v.description("The related party's unique identifier.")),
    relatedPartyRoleType: v.pipe(
      v.optional(
        v.picklist(['Association', 'Company', 'Employer', 'Organisation', 'Partnership', 'Trust']),
        'Employer',
      ),
      v.description("The related party's role type."),
    ),
    relationshipType: v.pipe(
      v.optional(
        v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
        'Employment',
      ),
      v.description('The relationship type.'),
    ),
    toDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        v.metadata({ examples: [''], readOnly: true }),
      ),
    ),
  }),
  v.description('The Party Role resource.'),
)

export type PartyRole = v.InferOutput<typeof PartyRoleSchema>

export const PermissionDeniedSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.description('The error code.'), v.metadata({ examples: ['403'] })),
    details: v.array(ErrorDetailsSchema),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['The client does not have sufficient permission'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The error status.'),
      v.metadata({ examples: ['PERMISSION_DENIED'] }),
    ),
  }),
)

export type PermissionDenied = v.InferOutput<typeof PermissionDeniedSchema>

export const RegisteredIdentifierTypeSchema = v.intersect([TypeSchema, v.object({})])

export type RegisteredIdentifierType = v.InferOutput<typeof RegisteredIdentifierTypeSchema>

export const RoleSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        ResourceIdSchema,
        v.description("The resource's unique identifier."),
        v.metadata({ readOnly: true }),
      ),
      reciprocalRole: v.pipe(v.string(), v.description('The reciprocal role name.')),
      reciprocalRoleDescription: v.pipe(
        v.string(),
        v.description('The reciprocal role description.'),
      ),
      relationship: v.pipe(v.string(), v.description('The relationship name.')),
      role: v.pipe(v.string(), v.description('The role name.')),
      roleDescription: v.pipe(v.string(), v.description('The role description.')),
    }),
  ),
  v.description('The Role Type resource.'),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const UnauthenticatedSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.description('The error code.'), v.metadata({ examples: ['401'] })),
    details: ErrorDetailsSchema,
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({
        examples: ['Request not authenticated due to missing, invalid, or expired token'],
      }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The error status.'),
      v.metadata({ examples: ['UNAUTHENTICATED'] }),
    ),
  }),
)

export type Unauthenticated = v.InferOutput<typeof UnauthenticatedSchema>

export const AddressIdParamsSchema = v.string()
export const ApiKeyParamsSchema = v.string()
export const DateOfBirthParamsSchema = v.string()
export const IdentifierParamsSchema = v.string()
export const PartyIdParamsSchema = v.string()
export const PlaceOfBirthParamsSchema = v.string()
export const ProductIdParamsSchema = v.string()
export const RegisteredIdentifierParamsSchema = v.string()
export const RoleIdParamsSchema = v.string()

export const LicenseRequestBody = {
  content: { 'application/json': { schema: LicenseSchema } },
  description: 'License resource',
  required: true,
}
export const IndividualRequestBody = {
  content: { 'application/json': { schema: IndividualSchema } },
  description: 'Individual resource',
  required: true,
}
export const AddressRequestBody = {
  content: { 'application/json': { schema: AddressSchema } },
  description: 'Address resource',
  required: true,
}
export const BusinessNameRequestBody = {
  content: { 'application/json': { schema: BusinessNameSchema } },
  description: 'Business Name resource',
  required: true,
}
export const ElectronicAddressRequestBody = {
  content: { 'application/json': { schema: ElectronicAddressSchema } },
  description: 'Electronic Address resource',
  required: true,
}
export const PartyRoleRequestBody = {
  content: { 'application/json': { schema: PartyRoleSchema } },
  description: 'Role resource',
  required: true,
}
export const OrganisationRequestBody = {
  content: { 'application/json': { schema: OrganisationSchema } },
  description: 'Organisation resource',
  required: true,
}

export const FailedPreconditionResponse = {
  description: 'Request can not be executed in the current system state',
  content: { 'application/json': { schema: FailedPreconditionSchema } },
}
export const InvalidArgumentResponse = {
  description: 'The client specified an invalid argument',
  content: { 'application/json': { schema: InvalidArgumentSchema } },
}
export const NotFoundResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: NotFoundSchema } },
}
export const PermissionDeniedResponse = {
  description: 'The client does not have sufficient permission',
  content: { 'application/json': { schema: PermissionDeniedSchema } },
}
export const UnauthenticatedResponse = {
  description: 'Request not authenticated due to missing, invalid, or expired token',
  content: { 'application/json': { schema: UnauthenticatedSchema } },
}
