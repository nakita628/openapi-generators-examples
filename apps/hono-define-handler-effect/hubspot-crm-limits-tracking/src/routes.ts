import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ObjectTypeDefinitionSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural form label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular form label for the object type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeDefinition = Schema.Schema.Type<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = Schema.Struct({
  allLabels: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'A list of all association labels.',
    jsonSchemaExamples: [null],
  }),
  fromObjectType: ObjectTypeDefinitionSchema,
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of association labels allowed.',
      jsonSchemaExamples: [null],
    }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the association label limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  toObjectType: ObjectTypeDefinitionSchema,
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The current number of association labels used.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssociationLabelLimitResponse = Schema.Schema.Type<
  typeof AssociationLabelLimitResponseSchema
>

export const AtLimitRecordSampleSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The label associated with a record that is at its limit.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The objectId of the object that is at its limit.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AtLimitRecordSample = Schema.Schema.Type<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The primary identifier of the record.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The unique identifier for the object.', jsonSchemaExamples: [null] }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The number of records currently in use.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type NearLimitRecordSample = Schema.Schema.Type<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = Schema.Struct({
  atLimitFromRecordSamples: Schema.Array(AtLimitRecordSampleSchema).annotate({
    description:
      'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
    jsonSchemaExamples: [null],
  }),
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of associations allowed for records.',
      jsonSchemaExamples: [null],
    }),
  nearLimitFromRecordSamples: Schema.Array(NearLimitRecordSampleSchema).annotate({
    description:
      'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
    jsonSchemaExamples: [null],
  }),
  totalRecordsAtLimit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of records that have reached their association limit.',
    jsonSchemaExamples: [null],
  }),
  totalRecordsNearLimit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of records that are approaching their association limit.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssociationRecordLimitResponse = Schema.Schema.Type<
  typeof AssociationRecordLimitResponseSchema
>

export const UsageForObjectTypeSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The number of records used for the object type.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type UsageForObjectType = Schema.Schema.Type<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = Schema.Struct({
  byObjectType: Schema.Array(UsageForObjectTypeSchema).annotate({
    description:
      'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
    jsonSchemaExamples: [null],
  }),
  overallLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of calculated properties allowed.',
      jsonSchemaExamples: [null],
    }),
  overallPercentage: Schema.Number.annotate({
    description:
      'The percentage of the overall limit that is currently being used for calculated properties.',
    jsonSchemaExamples: [null],
  }),
  overallUsage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total number of calculated properties currently in use.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CalculatedPropertyLimitResponse = Schema.Schema.Type<
  typeof CalculatedPropertyLimitResponseSchema
>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = Schema.Struct({
  results: Schema.Array(AssociationLabelLimitResponseSchema).annotate({
    description:
      'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseAssociationLabelLimitResponseNoPaging = Schema.Schema.Type<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = Schema.Struct({
  hasRecordsAtLimit: Schema.Boolean.annotate({
    description: 'Indicates whether there are records that have reached the association limit.',
    jsonSchemaExamples: [null],
  }),
  hasRecordsNearLimit: Schema.Boolean.annotate({
    description: 'Indicates whether there are records that are approaching the association limit.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeNearOrAtAssociationLimit = Schema.Schema.Type<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = Schema.Struct({
  results: Schema.Array(ObjectTypeNearOrAtAssociationLimitSchema).annotate({
    description:
      'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPaging = Schema.Schema.Type<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = Schema.Struct({
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of custom objects allowed.',
      jsonSchemaExamples: [null],
    }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the custom object limit that is currently used.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The current number of custom objects used.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CustomObjectLimitResponse = Schema.Schema.Type<typeof CustomObjectLimitResponseSchema>

export const CustomObjectRecordLimitResponseSchema = Schema.Struct({
  byObjectType: Schema.Array(UsageForObjectTypeSchema).annotate({
    description:
      'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
    jsonSchemaExamples: [null],
  }),
  overallLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of custom object records allowed.',
      jsonSchemaExamples: [null],
    }),
  overallPercentage: Schema.Number.annotate({
    description: 'The percentage of the overall custom object record limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  overallUsage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total number of custom object records currently in use.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CustomObjectRecordLimitResponse = Schema.Schema.Type<
  typeof CustomObjectRecordLimitResponseSchema
>

export const LimitAndUsageForObjectTypeSchema = Schema.Struct({
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum allowed count for the object type.',
      jsonSchemaExamples: [null],
    }),
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular label for the object type.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The current usage count for the object type.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type LimitAndUsageForObjectType = Schema.Schema.Type<typeof LimitAndUsageForObjectTypeSchema>

export const CustomPropertyLimitResponseSchema = Schema.Struct({
  byObjectType: Schema.Array(LimitAndUsageForObjectTypeSchema).annotate({
    description:
      'An array detailing the limit and usage of custom properties for each specific object type.',
    jsonSchemaExamples: [null],
  }),
  overallLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total limit for custom properties across all objects.',
      jsonSchemaExamples: [null],
    }),
  overallPercentage: Schema.Number.annotate({
    description: 'The percentage of the overall custom property limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  overallUsage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total number of custom properties currently in use across all objects.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CustomPropertyLimitResponse = Schema.Schema.Type<
  typeof CustomPropertyLimitResponseSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PipelineLimitResponseSchema = Schema.Struct({
  customObjectTypes: CustomObjectRecordLimitResponseSchema,
  hubspotDefinedObjectTypes: Schema.Array(LimitAndUsageForObjectTypeSchema).annotate({
    description:
      'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PipelineLimitResponse = Schema.Schema.Type<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = Schema.Struct({
  customObjectTypes: CustomObjectRecordLimitResponseSchema,
  hubspotDefinedObjectTypes: Schema.Array(LimitAndUsageForObjectTypeSchema).annotate({
    description:
      'An array of objects detailing the limits and usage for HubSpot-defined object types.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordLimitResponse = Schema.Schema.Type<typeof RecordLimitResponseSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cpq.price_books.read': '',
        'crm.objects.appointments.read': '',
        'crm.objects.appointments.sensitive.read.v2': '',
        'crm.objects.appointments.sensitive.write.v2': '',
        'crm.objects.appointments.write': '',
        'crm.objects.calls.read': '',
        'crm.objects.calls.write': '',
        'crm.objects.carts.read': '',
        'crm.objects.carts.write': '',
        'crm.objects.commercepayments.read': '',
        'crm.objects.commercepayments.write': '',
        'crm.objects.companies.highly_sensitive.read.v2': '',
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.read': '',
        'crm.objects.companies.sensitive.read.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.contracts.read': '',
        'crm.objects.courses.read': '',
        'crm.objects.courses.write': '',
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.objects.deals.highly_sensitive.read.v2': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.read': '',
        'crm.objects.deals.sensitive.read.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.emails.read': '',
        'crm.objects.emails.write': '',
        'crm.objects.feedback_submissions.read': '',
        'crm.objects.forecasts.read': '',
        'crm.objects.goals.read': '',
        'crm.objects.goals.write': '',
        'crm.objects.invoices.read': '',
        'crm.objects.invoices.write': '',
        'crm.objects.leads.read': '',
        'crm.objects.leads.write': '',
        'crm.objects.line_items.read': '',
        'crm.objects.line_items.write': '',
        'crm.objects.listings.read': '',
        'crm.objects.listings.write': '',
        'crm.objects.meetings.read': '',
        'crm.objects.meetings.write': '',
        'crm.objects.notes.read': '',
        'crm.objects.notes.write': '',
        'crm.objects.orders.read': '',
        'crm.objects.orders.write': '',
        'crm.objects.partner-clients.read': '',
        'crm.objects.partner-clients.write': '',
        'crm.objects.partner-services.read': '',
        'crm.objects.partner-services.write': '',
        'crm.objects.products.read': '',
        'crm.objects.products.write': '',
        'crm.objects.projects.highly_sensitive.read': '',
        'crm.objects.projects.highly_sensitive.write': '',
        'crm.objects.projects.read': '',
        'crm.objects.projects.sensitive.read': '',
        'crm.objects.projects.sensitive.write': '',
        'crm.objects.projects.write': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'crm.objects.services.read': '',
        'crm.objects.services.write': '',
        'crm.objects.subscriptions.read': '',
        'crm.objects.subscriptions.write': '',
        'crm.objects.tasks.read': '',
        'crm.objects.tasks.write': '',
        'crm.objects.tickets.highly_sensitive.read': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.read': '',
        'crm.objects.tickets.sensitive.read': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'crm.schemas.custom.read': '',
        'crm.schemas.custom.write': '',
        'e-commerce': '',
        'media_bridge.read': '',
        'revenue.contracts.read': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.price_books.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.calls.read': { user: ['public', 'private'], developer: false },
    'crm.objects.calls.write': { user: ['public', 'private'], developer: false },
    'crm.objects.carts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.carts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.companies.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.companies.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contracts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.custom.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.custom.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.emails.read': { user: ['public', 'private'], developer: false },
    'crm.objects.emails.write': { user: ['public', 'private'], developer: false },
    'crm.objects.feedback_submissions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.meetings.read': { user: ['public', 'private'], developer: false },
    'crm.objects.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.read': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.write': { user: ['public', 'private'], developer: false },
    'crm.objects.orders.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.orders.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.highly_sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.highly_sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tasks.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tasks.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'crm.schemas.custom.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.custom.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'e-commerce': { portal: ['public', 'private'], developer: false },
    'media_bridge.read': { portal: ['public', 'private'], developer: false },
    'revenue.contracts.read': { portal: ['public', 'private'], developer: false },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmLimits202609AssociationsLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectTypeId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      toObjectTypeId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseAssociationLabelLimitResponseNoPagingSchema,
  ),
})

export const getCrmLimits202609AssociationsRecordsFromHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
  ),
})

export const getCrmLimits202609AssociationsRecordsFromObjectTypeIdToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fromObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
  ),
})

export const getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(AssociationRecordLimitResponseSchema),
  })

export const getCrmLimits202609CalculatedPropertiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CalculatedPropertyLimitResponseSchema),
})

export const getCrmLimits202609CustomObjectTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CustomObjectLimitResponseSchema),
})

export const getCrmLimits202609CustomPropertiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CustomPropertyLimitResponseSchema),
})

export const getCrmLimits202609PipelinesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PipelineLimitResponseSchema),
})

export const getCrmLimits202609RecordsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RecordLimitResponseSchema),
})
