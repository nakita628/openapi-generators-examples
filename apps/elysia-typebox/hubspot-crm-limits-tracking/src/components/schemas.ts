import { t } from 'elysia'

export const ObjectTypeDefinitionSchema = t.Object(
  {
    objectTypeId: t.String({
      example: null,
      description: 'The unique identifier for the object type.',
    }),
    pluralLabel: t.String({
      example: null,
      description: 'The plural form label for the object type.',
    }),
    singularLabel: t.String({
      example: null,
      description: 'The singular form label for the object type.',
    }),
  },
  { example: null },
)

export const AssociationLabelLimitResponseSchema = t.Object(
  {
    allLabels: t.Array(t.String({ example: null }), {
      example: null,
      description: 'A list of all association labels.',
    }),
    fromObjectType: ObjectTypeDefinitionSchema,
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The maximum number of association labels allowed.',
    }),
    percentage: t.Number({
      example: null,
      description: 'The percentage of the association label limit that has been used.',
    }),
    toObjectType: ObjectTypeDefinitionSchema,
    usage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The current number of association labels used.',
    }),
  },
  { example: null },
)

export const AtLimitRecordSampleSchema = t.Object(
  {
    label: t.String({
      example: null,
      description: 'The label associated with a record that is at its limit.',
    }),
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The objectId of the object that is at its limit.',
    }),
  },
  { example: null },
)

export const NearLimitRecordSampleSchema = t.Object(
  {
    label: t.String({ example: null, description: 'The primary identifier of the record.' }),
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the object.',
    }),
    percentage: t.Number({
      example: null,
      description: 'The percentage of the limit that has been used.',
    }),
    usage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The number of records currently in use.',
    }),
  },
  { example: null },
)

export const AssociationRecordLimitResponseSchema = t.Object(
  {
    atLimitFromRecordSamples: t.Array(AtLimitRecordSampleSchema, {
      example: null,
      description:
        'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
    }),
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The maximum number of associations allowed for records.',
    }),
    nearLimitFromRecordSamples: t.Array(NearLimitRecordSampleSchema, {
      example: null,
      description:
        'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
    }),
    totalRecordsAtLimit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of records that have reached their association limit.',
    }),
    totalRecordsNearLimit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of records that are approaching their association limit.',
    }),
  },
  { example: null },
)

export const UsageForObjectTypeSchema = t.Object(
  {
    objectTypeId: t.String({
      example: null,
      description: 'The unique identifier for the object type.',
    }),
    pluralLabel: t.String({
      example: null,
      description: 'The plural form of the label for the object type.',
    }),
    singularLabel: t.String({
      example: null,
      description: 'The singular form of the label for the object type.',
    }),
    usage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The number of records used for the object type.',
    }),
  },
  { example: null },
)

export const CalculatedPropertyLimitResponseSchema = t.Object(
  {
    byObjectType: t.Array(UsageForObjectTypeSchema, {
      example: null,
      description:
        'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
    }),
    overallLimit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The maximum number of calculated properties allowed.',
    }),
    overallPercentage: t.Number({
      example: null,
      description:
        'The percentage of the overall limit that is currently being used for calculated properties.',
    }),
    overallUsage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The total number of calculated properties currently in use.',
    }),
  },
  { example: null },
)

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = t.Object(
  {
    results: t.Array(AssociationLabelLimitResponseSchema, {
      example: null,
      description:
        'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
    }),
  },
  { example: null },
)

export const ObjectTypeNearOrAtAssociationLimitSchema = t.Object(
  {
    hasRecordsAtLimit: t.Boolean({
      example: null,
      description: 'Indicates whether there are records that have reached the association limit.',
    }),
    hasRecordsNearLimit: t.Boolean({
      example: null,
      description:
        'Indicates whether there are records that are approaching the association limit.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'The unique identifier for the object type.',
    }),
    pluralLabel: t.String({
      example: null,
      description: 'The plural form of the label for the object type.',
    }),
    singularLabel: t.String({
      example: null,
      description: 'The singular form of the label for the object type.',
    }),
  },
  { example: null },
)

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = t.Object(
  {
    results: t.Array(ObjectTypeNearOrAtAssociationLimitSchema, {
      example: null,
      description:
        'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
    }),
  },
  { example: null },
)

export const CustomObjectLimitResponseSchema = t.Object(
  {
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The maximum number of custom objects allowed.',
    }),
    percentage: t.Number({
      example: null,
      description: 'The percentage of the custom object limit that is currently used.',
    }),
    usage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The current number of custom objects used.',
    }),
  },
  { example: null },
)

export const CustomObjectRecordLimitResponseSchema = t.Object(
  {
    byObjectType: t.Array(UsageForObjectTypeSchema, {
      example: null,
      description:
        'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
    }),
    overallLimit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The maximum number of custom object records allowed.',
    }),
    overallPercentage: t.Number({
      example: null,
      description: 'The percentage of the overall custom object record limit that has been used.',
    }),
    overallUsage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The total number of custom object records currently in use.',
    }),
  },
  { example: null },
)

export const LimitAndUsageForObjectTypeSchema = t.Object(
  {
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The maximum allowed count for the object type.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'The unique identifier for the object type.',
    }),
    percentage: t.Number({
      example: null,
      description: 'The percentage of the limit that has been used.',
    }),
    pluralLabel: t.String({ example: null, description: 'The plural label for the object type.' }),
    singularLabel: t.String({
      example: null,
      description: 'The singular label for the object type.',
    }),
    usage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The current usage count for the object type.',
    }),
  },
  { example: null },
)

export const CustomPropertyLimitResponseSchema = t.Object(
  {
    byObjectType: t.Array(LimitAndUsageForObjectTypeSchema, {
      example: null,
      description:
        'An array detailing the limit and usage of custom properties for each specific object type.',
    }),
    overallLimit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The total limit for custom properties across all objects.',
    }),
    overallPercentage: t.Number({
      example: null,
      description: 'The percentage of the overall custom property limit that has been used.',
    }),
    overallUsage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The total number of custom properties currently in use across all objects.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PipelineLimitResponseSchema = t.Object(
  {
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: t.Array(LimitAndUsageForObjectTypeSchema, {
      example: null,
      description:
        'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
    }),
  },
  { example: null },
)

export const RecordLimitResponseSchema = t.Object(
  {
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: t.Array(LimitAndUsageForObjectTypeSchema, {
      example: null,
      description:
        'An array of objects detailing the limits and usage for HubSpot-defined object types.',
    }),
  },
  { example: null },
)
