import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ObjectTypeDefinitionSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural form label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({ description: 'The singular form label for the object type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ObjectTypeDefinition = z.infer<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = z
  .object({
    allLabels: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'A list of all association labels.', examples: [null] }),
    fromObjectType: ObjectTypeDefinitionSchema,
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum number of association labels allowed.', examples: [null] }),
    percentage: z
      .number()
      .meta({
        description: 'The percentage of the association label limit that has been used.',
        examples: [null],
      }),
    toObjectType: ObjectTypeDefinitionSchema,
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of association labels used.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AssociationLabelLimitResponse = z.infer<typeof AssociationLabelLimitResponseSchema>

export const AtLimitRecordSampleSchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'The label associated with a record that is at its limit.',
        examples: [null],
      }),
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The objectId of the object that is at its limit.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AtLimitRecordSample = z.infer<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The primary identifier of the record.', examples: [null] }),
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier for the object.', examples: [null] }),
    percentage: z
      .number()
      .meta({ description: 'The percentage of the limit that has been used.', examples: [null] }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of records currently in use.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type NearLimitRecordSample = z.infer<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = z
  .object({
    atLimitFromRecordSamples: z
      .array(AtLimitRecordSampleSchema)
      .meta({
        description:
          'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
        examples: [null],
      }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of associations allowed for records.',
        examples: [null],
      }),
    nearLimitFromRecordSamples: z
      .array(NearLimitRecordSampleSchema)
      .meta({
        description:
          'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
        examples: [null],
      }),
    totalRecordsAtLimit: z
      .int32()
      .meta({
        description: 'The total number of records that have reached their association limit.',
        examples: [null],
      }),
    totalRecordsNearLimit: z
      .int32()
      .meta({
        description: 'The total number of records that are approaching their association limit.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AssociationRecordLimitResponse = z.infer<typeof AssociationRecordLimitResponseSchema>

export const UsageForObjectTypeSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural form of the label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({
        description: 'The singular form of the label for the object type.',
        examples: [null],
      }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of records used for the object type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type UsageForObjectType = z.infer<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = z
  .object({
    byObjectType: z
      .array(UsageForObjectTypeSchema)
      .meta({
        description:
          'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
        examples: [null],
      }),
    overallLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of calculated properties allowed.',
        examples: [null],
      }),
    overallPercentage: z
      .number()
      .meta({
        description:
          'The percentage of the overall limit that is currently being used for calculated properties.',
        examples: [null],
      }),
    overallUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of calculated properties currently in use.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CalculatedPropertyLimitResponse = z.infer<typeof CalculatedPropertyLimitResponseSchema>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = z
  .object({
    results: z
      .array(AssociationLabelLimitResponseSchema)
      .meta({
        description:
          'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseAssociationLabelLimitResponseNoPaging = z.infer<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = z
  .object({
    hasRecordsAtLimit: z
      .boolean()
      .meta({
        description: 'Indicates whether there are records that have reached the association limit.',
        examples: [null],
      }),
    hasRecordsNearLimit: z
      .boolean()
      .meta({
        description:
          'Indicates whether there are records that are approaching the association limit.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural form of the label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({
        description: 'The singular form of the label for the object type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectTypeNearOrAtAssociationLimit = z.infer<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = z
  .object({
    results: z
      .array(ObjectTypeNearOrAtAssociationLimitSchema)
      .meta({
        description:
          'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPaging = z.infer<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = z
  .object({
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum number of custom objects allowed.', examples: [null] }),
    percentage: z
      .number()
      .meta({
        description: 'The percentage of the custom object limit that is currently used.',
        examples: [null],
      }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of custom objects used.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CustomObjectLimitResponse = z.infer<typeof CustomObjectLimitResponseSchema>

export const CustomObjectRecordLimitResponseSchema = z
  .object({
    byObjectType: z
      .array(UsageForObjectTypeSchema)
      .meta({
        description:
          'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
        examples: [null],
      }),
    overallLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of custom object records allowed.',
        examples: [null],
      }),
    overallPercentage: z
      .number()
      .meta({
        description: 'The percentage of the overall custom object record limit that has been used.',
        examples: [null],
      }),
    overallUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of custom object records currently in use.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CustomObjectRecordLimitResponse = z.infer<typeof CustomObjectRecordLimitResponseSchema>

export const LimitAndUsageForObjectTypeSchema = z
  .object({
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum allowed count for the object type.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    percentage: z
      .number()
      .meta({ description: 'The percentage of the limit that has been used.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({ description: 'The singular label for the object type.', examples: [null] }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current usage count for the object type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type LimitAndUsageForObjectType = z.infer<typeof LimitAndUsageForObjectTypeSchema>

export const CustomPropertyLimitResponseSchema = z
  .object({
    byObjectType: z
      .array(LimitAndUsageForObjectTypeSchema)
      .meta({
        description:
          'An array detailing the limit and usage of custom properties for each specific object type.',
        examples: [null],
      }),
    overallLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total limit for custom properties across all objects.',
        examples: [null],
      }),
    overallPercentage: z
      .number()
      .meta({
        description: 'The percentage of the overall custom property limit that has been used.',
        examples: [null],
      }),
    overallUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of custom properties currently in use across all objects.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CustomPropertyLimitResponse = z.infer<typeof CustomPropertyLimitResponseSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PipelineLimitResponseSchema = z
  .object({
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: z
      .array(LimitAndUsageForObjectTypeSchema)
      .meta({
        description:
          'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PipelineLimitResponse = z.infer<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = z
  .object({
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: z
      .array(LimitAndUsageForObjectTypeSchema)
      .meta({
        description:
          'An array of objects detailing the limits and usage for HubSpot-defined object types.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordLimitResponse = z.infer<typeof RecordLimitResponseSchema>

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
  query: z.object({
    fromObjectTypeId: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseAssociationLabelLimitResponseNoPagingSchema,
})

export const getCrmLimits202609AssociationsRecordsFromHandler = defineHandler({
  response: CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
})

export const getCrmLimits202609AssociationsRecordsFromObjectTypeIdToHandler = defineHandler({
  param: z.object({ fromObjectTypeId: z.string().meta({ examples: [null] }) }),
  response: CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
})

export const getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdHandler =
  defineHandler({
    param: z.object({
      fromObjectTypeId: z.string().meta({ examples: [null] }),
      toObjectTypeId: z.string().meta({ examples: [null] }),
    }),
    response: AssociationRecordLimitResponseSchema,
  })

export const getCrmLimits202609CalculatedPropertiesHandler = defineHandler({
  response: CalculatedPropertyLimitResponseSchema,
})

export const getCrmLimits202609CustomObjectTypesHandler = defineHandler({
  response: CustomObjectLimitResponseSchema,
})

export const getCrmLimits202609CustomPropertiesHandler = defineHandler({
  response: CustomPropertyLimitResponseSchema,
})

export const getCrmLimits202609PipelinesHandler = defineHandler({
  response: PipelineLimitResponseSchema,
})

export const getCrmLimits202609RecordsHandler = defineHandler({
  response: RecordLimitResponseSchema,
})
