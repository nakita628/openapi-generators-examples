import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ObjectTypeDefinitionSchema = Type.Object(
  {
    objectTypeId: Type.String({
      description: 'The unique identifier for the object type.',
      examples: [null],
    }),
    pluralLabel: Type.String({
      description: 'The plural form label for the object type.',
      examples: [null],
    }),
    singularLabel: Type.String({
      description: 'The singular form label for the object type.',
      examples: [null],
    }),
  },
  { ref: 'ObjectTypeDefinition', examples: [null] },
)

export type ObjectTypeDefinition = Static<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = Type.Object(
  {
    allLabels: Type.Array(Type.String({ examples: [null] }), {
      description: 'A list of all association labels.',
      examples: [null],
    }),
    fromObjectType: ObjectTypeDefinitionSchema,
    limit: Type.Integer({
      description: 'The maximum number of association labels allowed.',
      examples: [null],
    }),
    percentage: Type.Number({
      description: 'The percentage of the association label limit that has been used.',
      examples: [null],
    }),
    toObjectType: ObjectTypeDefinitionSchema,
    usage: Type.Integer({
      description: 'The current number of association labels used.',
      examples: [null],
    }),
  },
  { ref: 'AssociationLabelLimitResponse', examples: [null] },
)

export type AssociationLabelLimitResponse = Static<typeof AssociationLabelLimitResponseSchema>

export const AtLimitRecordSampleSchema = Type.Object(
  {
    label: Type.String({
      description: 'The label associated with a record that is at its limit.',
      examples: [null],
    }),
    objectId: Type.Integer({
      description: 'The objectId of the object that is at its limit.',
      examples: [null],
    }),
  },
  { ref: 'AtLimitRecordSample', examples: [null] },
)

export type AtLimitRecordSample = Static<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = Type.Object(
  {
    label: Type.String({ description: 'The primary identifier of the record.', examples: [null] }),
    objectId: Type.Integer({
      description: 'The unique identifier for the object.',
      examples: [null],
    }),
    percentage: Type.Number({
      description: 'The percentage of the limit that has been used.',
      examples: [null],
    }),
    usage: Type.Integer({
      description: 'The number of records currently in use.',
      examples: [null],
    }),
  },
  { ref: 'NearLimitRecordSample', examples: [null] },
)

export type NearLimitRecordSample = Static<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = Type.Object(
  {
    atLimitFromRecordSamples: Type.Array(AtLimitRecordSampleSchema, {
      description:
        'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
      examples: [null],
    }),
    limit: Type.Integer({
      description: 'The maximum number of associations allowed for records.',
      examples: [null],
    }),
    nearLimitFromRecordSamples: Type.Array(NearLimitRecordSampleSchema, {
      description:
        'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
      examples: [null],
    }),
    totalRecordsAtLimit: Type.Integer({
      description: 'The total number of records that have reached their association limit.',
      examples: [null],
    }),
    totalRecordsNearLimit: Type.Integer({
      description: 'The total number of records that are approaching their association limit.',
      examples: [null],
    }),
  },
  { ref: 'AssociationRecordLimitResponse', examples: [null] },
)

export type AssociationRecordLimitResponse = Static<typeof AssociationRecordLimitResponseSchema>

export const UsageForObjectTypeSchema = Type.Object(
  {
    objectTypeId: Type.String({
      description: 'The unique identifier for the object type.',
      examples: [null],
    }),
    pluralLabel: Type.String({
      description: 'The plural form of the label for the object type.',
      examples: [null],
    }),
    singularLabel: Type.String({
      description: 'The singular form of the label for the object type.',
      examples: [null],
    }),
    usage: Type.Integer({
      description: 'The number of records used for the object type.',
      examples: [null],
    }),
  },
  { ref: 'UsageForObjectType', examples: [null] },
)

export type UsageForObjectType = Static<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = Type.Object(
  {
    byObjectType: Type.Array(UsageForObjectTypeSchema, {
      description:
        'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
      examples: [null],
    }),
    overallLimit: Type.Integer({
      description: 'The maximum number of calculated properties allowed.',
      examples: [null],
    }),
    overallPercentage: Type.Number({
      description:
        'The percentage of the overall limit that is currently being used for calculated properties.',
      examples: [null],
    }),
    overallUsage: Type.Integer({
      description: 'The total number of calculated properties currently in use.',
      examples: [null],
    }),
  },
  { ref: 'CalculatedPropertyLimitResponse', examples: [null] },
)

export type CalculatedPropertyLimitResponse = Static<typeof CalculatedPropertyLimitResponseSchema>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = Type.Object(
  {
    results: Type.Array(AssociationLabelLimitResponseSchema, {
      description:
        'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseAssociationLabelLimitResponseNoPaging', examples: [null] },
)

export type CollectionResponseAssociationLabelLimitResponseNoPaging = Static<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = Type.Object(
  {
    hasRecordsAtLimit: Type.Boolean({
      description: 'Indicates whether there are records that have reached the association limit.',
      examples: [null],
    }),
    hasRecordsNearLimit: Type.Boolean({
      description:
        'Indicates whether there are records that are approaching the association limit.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'The unique identifier for the object type.',
      examples: [null],
    }),
    pluralLabel: Type.String({
      description: 'The plural form of the label for the object type.',
      examples: [null],
    }),
    singularLabel: Type.String({
      description: 'The singular form of the label for the object type.',
      examples: [null],
    }),
  },
  { ref: 'ObjectTypeNearOrAtAssociationLimit', examples: [null] },
)

export type ObjectTypeNearOrAtAssociationLimit = Static<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = Type.Object(
  {
    results: Type.Array(ObjectTypeNearOrAtAssociationLimitSchema, {
      description:
        'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseObjectTypeNearOrAtAssociationLimitNoPaging', examples: [null] },
)

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPaging = Static<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = Type.Object(
  {
    limit: Type.Integer({
      description: 'The maximum number of custom objects allowed.',
      examples: [null],
    }),
    percentage: Type.Number({
      description: 'The percentage of the custom object limit that is currently used.',
      examples: [null],
    }),
    usage: Type.Integer({
      description: 'The current number of custom objects used.',
      examples: [null],
    }),
  },
  { ref: 'CustomObjectLimitResponse', examples: [null] },
)

export type CustomObjectLimitResponse = Static<typeof CustomObjectLimitResponseSchema>

export const CustomObjectRecordLimitResponseSchema = Type.Object(
  {
    byObjectType: Type.Array(UsageForObjectTypeSchema, {
      description:
        'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
      examples: [null],
    }),
    overallLimit: Type.Integer({
      description: 'The maximum number of custom object records allowed.',
      examples: [null],
    }),
    overallPercentage: Type.Number({
      description: 'The percentage of the overall custom object record limit that has been used.',
      examples: [null],
    }),
    overallUsage: Type.Integer({
      description: 'The total number of custom object records currently in use.',
      examples: [null],
    }),
  },
  { ref: 'CustomObjectRecordLimitResponse', examples: [null] },
)

export type CustomObjectRecordLimitResponse = Static<typeof CustomObjectRecordLimitResponseSchema>

export const LimitAndUsageForObjectTypeSchema = Type.Object(
  {
    limit: Type.Integer({
      description: 'The maximum allowed count for the object type.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'The unique identifier for the object type.',
      examples: [null],
    }),
    percentage: Type.Number({
      description: 'The percentage of the limit that has been used.',
      examples: [null],
    }),
    pluralLabel: Type.String({
      description: 'The plural label for the object type.',
      examples: [null],
    }),
    singularLabel: Type.String({
      description: 'The singular label for the object type.',
      examples: [null],
    }),
    usage: Type.Integer({
      description: 'The current usage count for the object type.',
      examples: [null],
    }),
  },
  { ref: 'LimitAndUsageForObjectType', examples: [null] },
)

export type LimitAndUsageForObjectType = Static<typeof LimitAndUsageForObjectTypeSchema>

export const CustomPropertyLimitResponseSchema = Type.Object(
  {
    byObjectType: Type.Array(LimitAndUsageForObjectTypeSchema, {
      description:
        'An array detailing the limit and usage of custom properties for each specific object type.',
      examples: [null],
    }),
    overallLimit: Type.Integer({
      description: 'The total limit for custom properties across all objects.',
      examples: [null],
    }),
    overallPercentage: Type.Number({
      description: 'The percentage of the overall custom property limit that has been used.',
      examples: [null],
    }),
    overallUsage: Type.Integer({
      description: 'The total number of custom properties currently in use across all objects.',
      examples: [null],
    }),
  },
  { ref: 'CustomPropertyLimitResponse', examples: [null] },
)

export type CustomPropertyLimitResponse = Static<typeof CustomPropertyLimitResponseSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const PipelineLimitResponseSchema = Type.Object(
  {
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: Type.Array(LimitAndUsageForObjectTypeSchema, {
      description:
        'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
      examples: [null],
    }),
  },
  { ref: 'PipelineLimitResponse', examples: [null] },
)

export type PipelineLimitResponse = Static<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = Type.Object(
  {
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: Type.Array(LimitAndUsageForObjectTypeSchema, {
      description:
        'An array of objects detailing the limits and usage for HubSpot-defined object types.',
      examples: [null],
    }),
  },
  { ref: 'RecordLimitResponse', examples: [null] },
)

export type RecordLimitResponse = Static<typeof RecordLimitResponseSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
