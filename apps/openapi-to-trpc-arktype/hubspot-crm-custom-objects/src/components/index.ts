import { type } from 'arktype'

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('The main category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'Additional context-specific information related to the error.',
  ),
  errors: type(ErrorDetailSchema).array().describe('The detailed error objects.'),
  'id?': type('string').describe('A unique ID for the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'URLs linking to documentation or resources associated with the error.',
  ),
  message: type('string').describe(
    'A human-readable string describing the error and possible remediation steps.',
  ),
  status: type('string').describe('The HTTP status code associated with the error.'),
  'subCategory?': type({}).describe('A more specific error category within each main category.'),
}).describe(
  'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
)

export type StandardErrorSchema = typeof StandardErrorSchema.infer

export const NextPageSchema = type({
  after: type('string').describe('A paging cursor token for retrieving subsequent pages.'),
  'link?': type('string').describe('A URL that can be used to retrieve the next page results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPageSchema = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe('A paging cursor token for retrieving previous pages.'),
  'link?': type('string').describe(
    "A URL that can be used to retrieve the previous pages' results.",
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPageSchema = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema })

export type PagingSchema = typeof PagingSchema.infer

export const AssociatedIdSchema = type({
  id: type('string').describe('The ID for the association type.'),
  type: type('string').describe('The type of associations.'),
}).describe('Contains the id and type of an association')

export type AssociatedIdSchema = typeof AssociatedIdSchema.infer

export const CollectionResponseAssociatedIdSchema = type({
  'paging?': PagingSchema,
  results: type(AssociatedIdSchema).array(),
})

export type CollectionResponseAssociatedIdSchema = typeof CollectionResponseAssociatedIdSchema.infer

export const ValueWithTimestampSchema = type({
  'sourceId?': type('string').describe('The unique ID of the property.'),
  'sourceLabel?': type('string').describe('A human-readable label.'),
  sourceType: type('string').describe('The property type.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the property was updated, in ISO 8601 format.'),
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who last updated the property.',
  ),
  value: type('string').describe('The property value.'),
}).describe('Property model that includes timestamp.')

export type ValueWithTimestampSchema = typeof ValueWithTimestampSchema.infer

export const SimplePublicObjectSchema = type({
  archived: type('boolean').describe('Whether the object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique ID of the object.'),
  'objectWriteTraceId?': type('string').describe(
    'An identifier used for tracing the write request for the object.',
  ),
  properties: type({ '[string]': 'string | null' }).describe(
    'Key-value pairs representing the properties of the object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'Key-value pairs representing the properties of the object along with their history.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('The URL associated with the object.'),
}).describe('A simple public object.')

export type SimplePublicObjectSchema = typeof SimplePublicObjectSchema.infer

export const CollectionResponseWithTotalSimplePublicObjectSchema = type({
  'paging?': PagingSchema,
  results: type(SimplePublicObjectSchema).array(),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of available results',
  ),
}).describe(
  'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
)

export type CollectionResponseWithTotalSimplePublicObjectSchema =
  typeof CollectionResponseWithTotalSimplePublicObjectSchema.infer

export const LabelsBetweenObjectPairSchema = type({
  fromObjectId: type('string').describe('Source unique ID of the object.'),
  fromObjectTypeId: type('string').describe('Source object type.'),
  labels: 'string[]',
  toObjectId: type('string').describe('Target unique ID of the object.'),
  toObjectTypeId: type('string').describe('Target object type.'),
}).describe('The relationship descriptors applicable between two object types.')

export type LabelsBetweenObjectPairSchema = typeof LabelsBetweenObjectPairSchema.infer

export const PublicObjectIdSchema = type({
  id: type('string').describe('The unique ID of the object.'),
}).describe('Contains the Id of a Public Object')

export type PublicObjectIdSchema = typeof PublicObjectIdSchema.infer

export const AssociationSpecSchema = type({
  associationCategory: type(
    "'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'",
  ).describe('The category of the association, such as "HUBSPOT_DEFINED".'),
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID representing the specific type of association.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpecSchema = typeof AssociationSpecSchema.infer

export const PublicAssociationsForObjectSchema = type({
  to: PublicObjectIdSchema,
  types: type(AssociationSpecSchema).array(),
})

export type PublicAssociationsForObjectSchema = typeof PublicAssociationsForObjectSchema.infer

export const BatchResponseSimplePublicObjectSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema).array(),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors that occurred during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch request was initially made, in ISO 8601 format.'),
  results: type(SimplePublicObjectSchema).array(),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing began, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request. The expected value is "COMPLETE".',
  ),
}).describe('A public object batch response object')

export type BatchResponseSimplePublicObjectSchema =
  typeof BatchResponseSimplePublicObjectSchema.infer

export const FilterSchema = type({
  'highValue?': type('string').describe(
    'The upper boundary value when using ranged-based filters.',
  ),
  operator: type(
    "'BETWEEN' | 'CONTAINS_TOKEN' | 'EQ' | 'GT' | 'GTE' | 'HAS_PROPERTY' | 'IN' | 'LT' | 'LTE' | 'NEQ' | 'NOT_CONTAINS_TOKEN' | 'NOT_HAS_PROPERTY' | 'NOT_IN'",
  ).describe('null'),
  propertyName: type('string').describe('The name of the property to apply the filter to.'),
  'value?': type('string').describe('The value to match against the property.'),
  'values?': type('string[]').describe('The values to match against the property.'),
}).describe(
  'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
)

export type FilterSchema = typeof FilterSchema.infer

export const FilterGroupSchema = type({ filters: type(FilterSchema).array() })

export type FilterGroupSchema = typeof FilterGroupSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema })

export type ForwardPagingSchema = typeof ForwardPagingSchema.infer

export const SimplePublicObjectIdSchema = type({
  id: type('string').describe('The unique ID of the object.'),
}).describe('Contains the Id of a Public Object')

export type SimplePublicObjectIdSchema = typeof SimplePublicObjectIdSchema.infer

export const BatchReadInputSimplePublicObjectIdSchema = type({
  'idProperty?': type('string').describe(
    'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
  ),
  inputs: type(SimplePublicObjectIdSchema).array(),
  properties: type('string[]').describe(
    'Key-value pairs for setting properties for the new object.',
  ),
  propertiesWithHistory: type('string[]').describe(
    'Key-value pairs for setting properties for the new object and their histories.',
  ),
}).describe(
  'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
)

export type BatchReadInputSimplePublicObjectIdSchema =
  typeof BatchReadInputSimplePublicObjectIdSchema.infer

export const SimplePublicUpsertObjectSchema = type({
  archived: type('boolean').describe('Whether the object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique ID of the object.'),
  new: type('boolean').describe('Whether the property is new.'),
  'objectWriteTraceId?': type('string').describe(
    'An identifier used for tracing the write request for the object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'Key-value pairs representing the properties of the object along with their history.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('The URL associated with the object.'),
}).describe('Represents a CRM object that has either been created or updated (upserted)')

export type SimplePublicUpsertObjectSchema = typeof SimplePublicUpsertObjectSchema.infer

export const BatchResponseSimplePublicUpsertObjectSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema).array(),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors that occurred during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was initiated, in ISO 8601 format.'),
  results: type(SimplePublicUpsertObjectSchema).array(),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process began execution, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request. The expected value is "COMPLETE".',
  ),
}).describe(
  'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
)

export type BatchResponseSimplePublicUpsertObjectSchema =
  typeof BatchResponseSimplePublicUpsertObjectSchema.infer

export const BatchInputSimplePublicObjectIdSchema = type({
  inputs: type(SimplePublicObjectIdSchema).array(),
})

export type BatchInputSimplePublicObjectIdSchema = typeof BatchInputSimplePublicObjectIdSchema.infer

export const SimplePublicObjectBatchInputUpsertSchema = type({
  id: type('string').describe('The unique ID of the object.'),
  'idProperty?': type('string').describe(
    'The name of a property whose values are unique for this object',
  ),
  'objectWriteTraceId?': type('string').describe('An identifier for tracing the creation request.'),
  properties: type({ '[string]': 'string' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
}).describe(
  'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
)

export type SimplePublicObjectBatchInputUpsertSchema =
  typeof SimplePublicObjectBatchInputUpsertSchema.infer

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = type({
  inputs: type(SimplePublicObjectBatchInputUpsertSchema).array(),
})

export type BatchInputSimplePublicObjectBatchInputUpsertSchema =
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema.infer

export const PublicDefaultAssociationSchema = type({
  associationSpec: AssociationSpecSchema,
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
})

export type PublicDefaultAssociationSchema = typeof PublicDefaultAssociationSchema.infer

export const PublicObjectSearchRequestSchema = type({
  after: type('string').describe('A paging cursor token for retrieving subsequent pages.'),
  filterGroups: type(FilterGroupSchema)
    .array()
    .describe('Up to 6 groups of filters defining additional query criteria.'),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum results to return, up to 200 objects.',
  ),
  properties: type('string[]').describe('A list of property names to include in the response.'),
  'query?': type('string').describe('The search query string, up to 3000 characters.'),
  sorts: type('string[]').describe('Specifies sorting order based on object properties.'),
}).describe('Describes a search request')

export type PublicObjectSearchRequestSchema = typeof PublicObjectSearchRequestSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const SimplePublicObjectInputSchema = type({
  properties: type({ '[string]': 'string' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
}).describe(
  'Represents the input required to create or update a CRM object, containing an object with property names and their corresponding values.',
)

export type SimplePublicObjectInputSchema = typeof SimplePublicObjectInputSchema.infer

export const BatchResponsePublicDefaultAssociationSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema).array(),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors that occurred during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was initiated, in ISO 8601 format.'),
  results: type(PublicDefaultAssociationSchema).array(),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process began execution, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
  ),
}).describe('The response returned after performing a batch operation on associations.')

export type BatchResponsePublicDefaultAssociationSchema =
  typeof BatchResponsePublicDefaultAssociationSchema.infer

export const SimplePublicObjectWithAssociationsSchema = type({
  archived: type('boolean').describe('Whether the object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was archived, in ISO 8601 format.'),
  'associations?': type({ '[string]': CollectionResponseAssociatedIdSchema }).describe(
    'A list defining relationships with other objects.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique ID of the object.'),
  'objectWriteTraceId?': type('string').describe(
    'An identifier used for tracing the creation or update request of the object.',
  ),
  properties: type({ '[string]': 'string | null' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'Key-value pairs representing the properties of the object along with their history.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe(
    'The URL on the API that provide direct navigation to the corresponding UI pages for the connectors.',
  ),
}).describe(
  'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
)

export type SimplePublicObjectWithAssociationsSchema =
  typeof SimplePublicObjectWithAssociationsSchema.infer

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(SimplePublicObjectWithAssociationsSchema).array(),
})

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema.infer

export const PublicMergeInputSchema = type({
  objectIdToMerge: type('string').describe(
    'The ID of the object that will be merged into the primary object.',
  ),
  primaryObjectId: type('string').describe(
    'The ID of the primary object into which another object will be merged.',
  ),
}).describe('Input data for merging two records.')

export type PublicMergeInputSchema = typeof PublicMergeInputSchema.infer

export const SimplePublicObjectBatchInputSchema = type({
  id: type('string').describe(
    'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
  ),
  'idProperty?': type('string').describe(
    'The name of a property whose values are unique for this object',
  ),
  'objectWriteTraceId?': type('string').describe('A unique identifier for tracing the request.'),
  properties: type({ '[string]': 'string' }).describe(
    'Key-value pairs representing the properties of the object.',
  ),
}).describe(
  'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
)

export type SimplePublicObjectBatchInputSchema = typeof SimplePublicObjectBatchInputSchema.infer

export const BatchInputSimplePublicObjectBatchInputSchema = type({
  inputs: type(SimplePublicObjectBatchInputSchema).array(),
})

export type BatchInputSimplePublicObjectBatchInputSchema =
  typeof BatchInputSimplePublicObjectBatchInputSchema.infer

export const SimplePublicObjectBatchInputForCreateSchema = type({
  associations: type(PublicAssociationsForObjectSchema).array(),
  'objectWriteTraceId?': type('string').describe(
    'An identifier used for tracing the creation or update request of the object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
}).describe(
  'An input object that contains a collection of objects to be created together in a batch.',
)

export type SimplePublicObjectBatchInputForCreateSchema =
  typeof SimplePublicObjectBatchInputForCreateSchema.infer

export const SimplePublicObjectInputForCreateSchema = type({
  associations: type(PublicAssociationsForObjectSchema).array(),
  properties: type({ '[string]': 'string' }).describe(
    'Key-value pairs for setting properties for the new object.',
  ),
}).describe(
  'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
)

export type SimplePublicObjectInputForCreateSchema =
  typeof SimplePublicObjectInputForCreateSchema.infer

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = type({
  inputs: type(SimplePublicObjectBatchInputForCreateSchema).array(),
})

export type BatchInputSimplePublicObjectBatchInputForCreateSchema =
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema.infer
