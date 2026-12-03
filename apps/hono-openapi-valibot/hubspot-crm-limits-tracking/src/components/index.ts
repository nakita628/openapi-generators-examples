import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ObjectTypeDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      objectTypeId: v.pipe(
        v.string(),
        v.description('The unique identifier for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      pluralLabel: v.pipe(
        v.string(),
        v.description('The plural form label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      singularLabel: v.pipe(
        v.string(),
        v.description('The singular form label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ObjectTypeDefinition' }),
)

export type ObjectTypeDefinition = v.InferOutput<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      allLabels: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('A list of all association labels.'),
        v.metadata({ examples: [null] }),
      ),
      fromObjectType: ObjectTypeDefinitionSchema,
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of association labels allowed.'),
        v.metadata({ examples: [null] }),
      ),
      percentage: v.pipe(
        v.number(),
        v.description('The percentage of the association label limit that has been used.'),
        v.metadata({ examples: [null] }),
      ),
      toObjectType: ObjectTypeDefinitionSchema,
      usage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The current number of association labels used.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AssociationLabelLimitResponse' }),
)

export type AssociationLabelLimitResponse = v.InferOutput<
  typeof AssociationLabelLimitResponseSchema
>

export const AtLimitRecordSampleSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('The label associated with a record that is at its limit.'),
        v.metadata({ examples: [null] }),
      ),
      objectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The objectId of the object that is at its limit.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AtLimitRecordSample' }),
)

export type AtLimitRecordSample = v.InferOutput<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('The primary identifier of the record.'),
        v.metadata({ examples: [null] }),
      ),
      objectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier for the object.'),
        v.metadata({ examples: [null] }),
      ),
      percentage: v.pipe(
        v.number(),
        v.description('The percentage of the limit that has been used.'),
        v.metadata({ examples: [null] }),
      ),
      usage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of records currently in use.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NearLimitRecordSample' }),
)

export type NearLimitRecordSample = v.InferOutput<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      atLimitFromRecordSamples: v.pipe(
        v.array(AtLimitRecordSampleSchema),
        v.description(
          'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of associations allowed for records.'),
        v.metadata({ examples: [null] }),
      ),
      nearLimitFromRecordSamples: v.pipe(
        v.array(NearLimitRecordSampleSchema),
        v.description(
          'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
        ),
        v.metadata({ examples: [null] }),
      ),
      totalRecordsAtLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records that have reached their association limit.'),
        v.metadata({ examples: [null] }),
      ),
      totalRecordsNearLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records that are approaching their association limit.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AssociationRecordLimitResponse' }),
)

export type AssociationRecordLimitResponse = v.InferOutput<
  typeof AssociationRecordLimitResponseSchema
>

export const UsageForObjectTypeSchema = v.pipe(
  v.pipe(
    v.object({
      objectTypeId: v.pipe(
        v.string(),
        v.description('The unique identifier for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      pluralLabel: v.pipe(
        v.string(),
        v.description('The plural form of the label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      singularLabel: v.pipe(
        v.string(),
        v.description('The singular form of the label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      usage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of records used for the object type.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'UsageForObjectType' }),
)

export type UsageForObjectType = v.InferOutput<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      byObjectType: v.pipe(
        v.array(UsageForObjectTypeSchema),
        v.description(
          'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
      overallLimit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of calculated properties allowed.'),
        v.metadata({ examples: [null] }),
      ),
      overallPercentage: v.pipe(
        v.number(),
        v.description(
          'The percentage of the overall limit that is currently being used for calculated properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
      overallUsage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of calculated properties currently in use.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CalculatedPropertyLimitResponse' }),
)

export type CalculatedPropertyLimitResponse = v.InferOutput<
  typeof CalculatedPropertyLimitResponseSchema
>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = v.pipe(
  v.pipe(
    v.object({
      results: v.pipe(
        v.array(AssociationLabelLimitResponseSchema),
        v.description(
          'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponseAssociationLabelLimitResponseNoPaging' }),
)

export type CollectionResponseAssociationLabelLimitResponseNoPaging = v.InferOutput<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = v.pipe(
  v.pipe(
    v.object({
      hasRecordsAtLimit: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether there are records that have reached the association limit.',
        ),
        v.metadata({ examples: [null] }),
      ),
      hasRecordsNearLimit: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether there are records that are approaching the association limit.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description('The unique identifier for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      pluralLabel: v.pipe(
        v.string(),
        v.description('The plural form of the label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      singularLabel: v.pipe(
        v.string(),
        v.description('The singular form of the label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ObjectTypeNearOrAtAssociationLimit' }),
)

export type ObjectTypeNearOrAtAssociationLimit = v.InferOutput<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = v.pipe(
  v.pipe(
    v.object({
      results: v.pipe(
        v.array(ObjectTypeNearOrAtAssociationLimitSchema),
        v.description(
          'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponseObjectTypeNearOrAtAssociationLimitNoPaging' }),
)

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPaging = v.InferOutput<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of custom objects allowed.'),
        v.metadata({ examples: [null] }),
      ),
      percentage: v.pipe(
        v.number(),
        v.description('The percentage of the custom object limit that is currently used.'),
        v.metadata({ examples: [null] }),
      ),
      usage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The current number of custom objects used.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CustomObjectLimitResponse' }),
)

export type CustomObjectLimitResponse = v.InferOutput<typeof CustomObjectLimitResponseSchema>

export const CustomObjectRecordLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      byObjectType: v.pipe(
        v.array(UsageForObjectTypeSchema),
        v.description(
          'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
      overallLimit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of custom object records allowed.'),
        v.metadata({ examples: [null] }),
      ),
      overallPercentage: v.pipe(
        v.number(),
        v.description(
          'The percentage of the overall custom object record limit that has been used.',
        ),
        v.metadata({ examples: [null] }),
      ),
      overallUsage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of custom object records currently in use.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CustomObjectRecordLimitResponse' }),
)

export type CustomObjectRecordLimitResponse = v.InferOutput<
  typeof CustomObjectRecordLimitResponseSchema
>

export const LimitAndUsageForObjectTypeSchema = v.pipe(
  v.pipe(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum allowed count for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description('The unique identifier for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      percentage: v.pipe(
        v.number(),
        v.description('The percentage of the limit that has been used.'),
        v.metadata({ examples: [null] }),
      ),
      pluralLabel: v.pipe(
        v.string(),
        v.description('The plural label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      singularLabel: v.pipe(
        v.string(),
        v.description('The singular label for the object type.'),
        v.metadata({ examples: [null] }),
      ),
      usage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The current usage count for the object type.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'LimitAndUsageForObjectType' }),
)

export type LimitAndUsageForObjectType = v.InferOutput<typeof LimitAndUsageForObjectTypeSchema>

export const CustomPropertyLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      byObjectType: v.pipe(
        v.array(LimitAndUsageForObjectTypeSchema),
        v.description(
          'An array detailing the limit and usage of custom properties for each specific object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
      overallLimit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total limit for custom properties across all objects.'),
        v.metadata({ examples: [null] }),
      ),
      overallPercentage: v.pipe(
        v.number(),
        v.description('The percentage of the overall custom property limit that has been used.'),
        v.metadata({ examples: [null] }),
      ),
      overallUsage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of custom properties currently in use across all objects.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CustomPropertyLimitResponse' }),
)

export type CustomPropertyLimitResponse = v.InferOutput<typeof CustomPropertyLimitResponseSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('The status code associated with the error detail'),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the field or parameter in which the error was found.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description('further information about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PipelineLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      customObjectTypes: CustomObjectRecordLimitResponseSchema,
      hubspotDefinedObjectTypes: v.pipe(
        v.array(LimitAndUsageForObjectTypeSchema),
        v.description(
          'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PipelineLimitResponse' }),
)

export type PipelineLimitResponse = v.InferOutput<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = v.pipe(
  v.pipe(
    v.object({
      customObjectTypes: CustomObjectRecordLimitResponseSchema,
      hubspotDefinedObjectTypes: v.pipe(
        v.array(LimitAndUsageForObjectTypeSchema),
        v.description(
          'An array of objects detailing the limits and usage for HubSpot-defined object types.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RecordLimitResponse' }),
)

export type RecordLimitResponse = v.InferOutput<typeof RecordLimitResponseSchema>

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
