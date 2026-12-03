import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorDetailSchema = v.pipe(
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
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The main category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('Additional context-specific information related to the error.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description('The detailed error objects.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique ID for the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('URLs linking to documentation or resources associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable string describing the error and possible remediation steps.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The HTTP status code associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('A more specific error category within each main category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  ),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving subsequent pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that can be used to retrieve the next page results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving previous pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description("A URL that can be used to retrieve the previous pages' results."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const AssociatedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID for the association type.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of associations.'),
      v.metadata({ examples: ['deal_to_contact'] }),
    ),
  }),
  v.description('Contains the id and type of an association'),
  v.metadata({ examples: [null] }),
)

export type AssociatedId = v.InferOutput<typeof AssociatedIdSchema>

export const CollectionResponseAssociatedIdSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(v.array(AssociatedIdSchema), v.metadata({ examples: [null] })),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseAssociatedId = v.InferOutput<
  typeof CollectionResponseAssociatedIdSchema
>

export const ValueWithTimestampSchema = v.pipe(
  v.object({
    sourceId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique ID of the property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceLabel: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable label.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceType: v.pipe(
      v.string(),
      v.description('The property type.'),
      v.metadata({ examples: [null] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the property was updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    updatedByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who last updated the property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The property value.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Property model that includes timestamp.'),
  v.metadata({ examples: [null] }),
)

export type ValueWithTimestamp = v.InferOutput<typeof ValueWithTimestampSchema>

export const SimplePublicObjectSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the object is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the object was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('An identifier used for tracing the write request for the object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'Key-value pairs representing the properties of the object along with their history.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL associated with the object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('A simple public object.'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObject = v.InferOutput<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(v.array(SimplePublicObjectSchema), v.metadata({ examples: [null] })),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of available results'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  ),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalSimplePublicObject = v.InferOutput<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const LabelsBetweenObjectPairSchema = v.pipe(
  v.object({
    fromObjectId: v.pipe(
      v.string(),
      v.description('Source unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    fromObjectTypeId: v.pipe(
      v.string(),
      v.description('Source object type.'),
      v.metadata({ examples: [null] }),
    ),
    labels: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.metadata({ examples: [null] }),
    ),
    toObjectId: v.pipe(
      v.string(),
      v.description('Target unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    toObjectTypeId: v.pipe(
      v.string(),
      v.description('Target object type.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('The relationship descriptors applicable between two object types.'),
  v.metadata({ examples: [null] }),
)

export type LabelsBetweenObjectPair = v.InferOutput<typeof LabelsBetweenObjectPairSchema>

export const PublicObjectIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Contains the Id of a Public Object'),
  v.metadata({ examples: [null] }),
)

export type PublicObjectId = v.InferOutput<typeof PublicObjectIdSchema>

export const AssociationSpecSchema = v.pipe(
  v.object({
    associationCategory: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description('The category of the association, such as "HUBSPOT_DEFINED".'),
      v.metadata({ examples: [null] }),
    ),
    associationTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID representing the specific type of association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type AssociationSpec = v.InferOutput<typeof AssociationSpecSchema>

export const PublicAssociationsForObjectSchema = v.pipe(
  v.object({
    to: PublicObjectIdSchema,
    types: v.pipe(v.array(AssociationSpecSchema), v.metadata({ examples: [null] })),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationsForObject = v.InferOutput<typeof PublicAssociationsForObjectSchema>

export const BatchResponseSimplePublicObjectSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(v.pipe(v.array(StandardErrorSchema), v.metadata({ examples: [null] }))),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of errors that occurred during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the batch request was initially made, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(v.array(SimplePublicObjectSchema), v.metadata({ examples: [null] })),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing began, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request. The expected value is "COMPLETE".',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('A public object batch response object'),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicObject = v.InferOutput<
  typeof BatchResponseSimplePublicObjectSchema
>

export const FilterSchema = v.pipe(
  v.object({
    highValue: v.optional(
      v.pipe(
        v.string(),
        v.description('The upper boundary value when using ranged-based filters.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    operator: v.pipe(
      v.picklist([
        'BETWEEN',
        'CONTAINS_TOKEN',
        'EQ',
        'GT',
        'GTE',
        'HAS_PROPERTY',
        'IN',
        'LT',
        'LTE',
        'NEQ',
        'NOT_CONTAINS_TOKEN',
        'NOT_HAS_PROPERTY',
        'NOT_IN',
      ]),
      v.description('null'),
      v.metadata({ examples: [null] }),
    ),
    propertyName: v.pipe(
      v.string(),
      v.description('The name of the property to apply the filter to.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description('The value to match against the property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('The values to match against the property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  ),
  v.metadata({ examples: [null] }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterGroupSchema = v.pipe(
  v.object({ filters: v.pipe(v.array(FilterSchema), v.metadata({ examples: [null] })) }),
  v.metadata({ examples: [null] }),
)

export type FilterGroup = v.InferOutput<typeof FilterGroupSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const SimplePublicObjectIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: ['430001'] }),
    ),
  }),
  v.description('Contains the Id of a Public Object'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectId = v.InferOutput<typeof SimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = v.pipe(
  v.object({
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputs: v.pipe(v.array(SimplePublicObjectIdSchema), v.metadata({ examples: [null] })),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs for setting properties for the new object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'Key-value pairs for setting properties for the new object and their histories.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchReadInputSimplePublicObjectId = v.InferOutput<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const SimplePublicUpsertObjectSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the object is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the object was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    new: v.pipe(
      v.boolean(),
      v.description('Whether the property is new.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('An identifier used for tracing the write request for the object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'Key-value pairs representing the properties of the object along with their history.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL associated with the object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Represents a CRM object that has either been created or updated (upserted)'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicUpsertObject = v.InferOutput<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(v.pipe(v.array(StandardErrorSchema), v.metadata({ examples: [null] }))),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of errors that occurred during the operation.'),
        v.metadata({ examples: [10] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the batch process was initiated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(v.array(SimplePublicUpsertObjectSchema), v.metadata({ examples: [null] })),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process began execution, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request. The expected value is "COMPLETE".',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicUpsertObject = v.InferOutput<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchInputSimplePublicObjectIdSchema = v.pipe(
  v.object({
    inputs: v.pipe(v.array(SimplePublicObjectIdSchema), v.metadata({ examples: [null] })),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectId = v.InferOutput<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of a property whose values are unique for this object'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('An identifier for tracing the creation request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectBatchInputUpsert = v.InferOutput<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectBatchInputUpsertSchema),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectBatchInputUpsert = v.InferOutput<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const PublicDefaultAssociationSchema = v.pipe(
  v.object({
    associationSpec: AssociationSpecSchema,
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type PublicDefaultAssociation = v.InferOutput<typeof PublicDefaultAssociationSchema>

export const PublicObjectSearchRequestSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving subsequent pages.'),
      v.metadata({ examples: [null] }),
    ),
    filterGroups: v.pipe(
      v.array(FilterGroupSchema),
      v.description('Up to 6 groups of filters defining additional query criteria.'),
      v.metadata({ examples: [null] }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum results to return, up to 200 objects.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A list of property names to include in the response.'),
      v.metadata({ examples: [null] }),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description('The search query string, up to 3000 characters.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sorts: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Specifies sorting order based on object properties.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Describes a search request'),
  v.metadata({ examples: [null] }),
)

export type PublicObjectSearchRequest = v.InferOutput<typeof PublicObjectSearchRequestSchema>

export const ErrorSchema = v.pipe(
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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const SimplePublicObjectInputSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the input required to create or update a CRM object, containing an object with property names and their corresponding values.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectInput = v.InferOutput<typeof SimplePublicObjectInputSchema>

export const BatchResponsePublicDefaultAssociationSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(v.pipe(v.array(StandardErrorSchema), v.metadata({ examples: [null] }))),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of errors that occurred during the operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the batch process was initiated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(v.array(PublicDefaultAssociationSchema), v.metadata({ examples: [null] })),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process began execution, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('The response returned after performing a batch operation on associations.'),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicDefaultAssociation = v.InferOutput<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const SimplePublicObjectWithAssociationsSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the object is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the object was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    associations: v.optional(
      v.pipe(
        v.record(v.string(), CollectionResponseAssociatedIdSchema),
        v.description('A list defining relationships with other objects.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An identifier used for tracing the creation or update request of the object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'Key-value pairs representing the properties of the object along with their history.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL on the API that provide direct navigation to the corresponding UI pages for the connectors.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectWithAssociations = v.InferOutput<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(SimplePublicObjectWithAssociationsSchema),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = v.InferOutput<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const PublicMergeInputSchema = v.pipe(
  v.object({
    objectIdToMerge: v.pipe(
      v.string(),
      v.description('The ID of the object that will be merged into the primary object.'),
      v.metadata({ examples: [null] }),
    ),
    primaryObjectId: v.pipe(
      v.string(),
      v.description('The ID of the primary object into which another object will be merged.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Input data for merging two records.'),
  v.metadata({ examples: [null] }),
)

export type PublicMergeInput = v.InferOutput<typeof PublicMergeInputSchema>

export const SimplePublicObjectBatchInputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
      ),
      v.metadata({ examples: [null] }),
    ),
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of a property whose values are unique for this object'),
        v.metadata({ examples: ['my_unique_property_name'] }),
      ),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for tracing the request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectBatchInput = v.InferOutput<typeof SimplePublicObjectBatchInputSchema>

export const BatchInputSimplePublicObjectBatchInputSchema = v.pipe(
  v.object({
    inputs: v.pipe(v.array(SimplePublicObjectBatchInputSchema), v.metadata({ examples: [null] })),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectBatchInput = v.InferOutput<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const SimplePublicObjectBatchInputForCreateSchema = v.pipe(
  v.object({
    associations: v.pipe(
      v.array(PublicAssociationsForObjectSchema),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An identifier used for tracing the creation or update request of the object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'An input object that contains a collection of objects to be created together in a batch.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectBatchInputForCreate = v.InferOutput<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectInputForCreateSchema = v.pipe(
  v.object({
    associations: v.pipe(
      v.array(PublicAssociationsForObjectSchema),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs for setting properties for the new object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectInputForCreate = v.InferOutput<
  typeof SimplePublicObjectInputForCreateSchema
>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectBatchInputForCreateSchema),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectBatchInputForCreate = v.InferOutput<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.appointments.read': 'Read appointments',
        'crm.objects.appointments.sensitive.read.v2': 'Read appointments (sensitive)',
        'crm.objects.appointments.sensitive.write.v2': 'Write appointments (sensitive)',
        'crm.objects.appointments.write': 'Write appointments',
        'crm.objects.carts.read': 'Read carts',
        'crm.objects.carts.write': 'Write cart',
        'crm.objects.commercepayments.read': 'Read commerce payments',
        'crm.objects.commercepayments.write': 'Write commerce payments',
        'crm.objects.companies.highly_sensitive.read.v2': 'View company records (highly-sensitive)',
        'crm.objects.companies.highly_sensitive.write.v2':
          'Change company records (highly-sensitive)',
        'crm.objects.companies.read': 'Create or update company records',
        'crm.objects.companies.sensitive.read.v2': 'View sensitive properties on company records',
        'crm.objects.companies.sensitive.write.v2':
          'Create or update sensitive properties on company records',
        'crm.objects.companies.write': 'View company records',
        'crm.objects.contacts.highly_sensitive.read.v2': 'View contact records (highly-sensitive)',
        'crm.objects.contacts.highly_sensitive.write.v2':
          'Change contact records (highly-sensitive)',
        'crm.objects.contacts.read': 'View contact records',
        'crm.objects.contacts.sensitive.read.v2': 'View sensitive properties on contact records',
        'crm.objects.contacts.sensitive.write.v2':
          'Create or update sensitive properties on contact records',
        'crm.objects.contacts.write': 'Create or update contact records',
        'crm.objects.courses.read': 'Read courses',
        'crm.objects.courses.write': 'Write courses',
        'crm.objects.custom.highly_sensitive.read.v2':
          'View custom object records (highly-sensitive)',
        'crm.objects.custom.highly_sensitive.write.v2':
          'Change custom object records (highly-sensitive)',
        'crm.objects.custom.read': 'View custom object records',
        'crm.objects.custom.sensitive.read.v2': 'View custom object records (sensitive)',
        'crm.objects.custom.sensitive.write.v2': 'Change custom object records (sensitive)',
        'crm.objects.custom.write': 'Change custom object records',
        'crm.objects.deals.highly_sensitive.read.v2': 'View deal records (highly-sensitive)',
        'crm.objects.deals.highly_sensitive.write.v2': 'Change deal records (highly-sensitive)',
        'crm.objects.deals.read': 'View deal records',
        'crm.objects.deals.sensitive.read.v2': 'View sensitive properties on deal records',
        'crm.objects.deals.sensitive.write.v2':
          'Create or update sensitive properties on deal records',
        'crm.objects.deals.write': 'Create or update deal records',
        'crm.objects.goals.read': 'Read access to goals',
        'crm.objects.goals.write': 'Create and update goals',
        'crm.objects.invoices.read': 'Read invoices',
        'crm.objects.invoices.write': 'Write invoices',
        'crm.objects.leads.read': 'Read lead objects',
        'crm.objects.leads.write': 'Modify lead objects',
        'crm.objects.line_items.read': 'Line Items',
        'crm.objects.line_items.write': 'Line Items',
        'crm.objects.listings.read': 'Read listings',
        'crm.objects.listings.write': 'Write listings',
        'crm.objects.orders.read': 'Read Orders',
        'crm.objects.orders.write': 'Write orders',
        'crm.objects.partner-clients.read': 'View Partner Client CRM objects',
        'crm.objects.partner-clients.write': 'Edit Partner Client CRM objects',
        'crm.objects.partner-services.read': 'View Partner Service CRM objects',
        'crm.objects.partner-services.write': 'Edit Partner Service CRM objects',
        'crm.objects.products.read': 'Read products in Products Library',
        'crm.objects.products.write': 'Write products in Products Library',
        'crm.objects.projects.highly_sensitive.read': 'Read projects (highly-sensitive)',
        'crm.objects.projects.highly_sensitive.write': 'Write projects (highly-sensitive)',
        'crm.objects.projects.read': 'Read projects',
        'crm.objects.projects.sensitive.read': 'Read projects (sensitive)',
        'crm.objects.projects.sensitive.write': 'Write projects (sensitive)',
        'crm.objects.projects.write': 'Write projects',
        'crm.objects.quotes.read': 'Quotes',
        'crm.objects.quotes.write': 'Quotes',
        'crm.objects.services.read': 'Read services',
        'crm.objects.services.write': 'Write services',
        'crm.objects.subscriptions.read': 'Read Commerce Subscriptions',
        'crm.objects.subscriptions.write': 'Write subscriptions',
        'crm.objects.users.read': 'Read User CRM objects',
        'crm.objects.users.write': 'Write User CRM objects',
        'e-commerce': 'Access to ecommerce',
        'media_bridge.read': 'Read media and media events',
        oauth: 'Basic HubSpot account information',
        tickets: 'Tickets',
        'tickets.highly_sensitive.v2': 'Tickets (highly-sensitive)',
        'tickets.sensitive.v2': 'Tickets (sensitive)',
      },
    },
  },
}
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler =
  defineHandler({
    param: v.object({
      fromObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    response: BatchResponsePublicDefaultAssociationSchema,
  })

export const getCrmObjects202609ObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({
    after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
    associations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ examples: [null], default: 10 }),
    ),
    properties: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  response: CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
})

export const postCrmObjects202609ObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: SimplePublicObjectInputForCreateSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectIdSchema,
})

export const postCrmObjects202609ObjectTypeBatchCreateHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectBatchInputForCreateSchema,
  response: BatchResponseSimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchReadHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: BatchReadInputSimplePublicObjectIdSchema,
  response: BatchResponseSimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectBatchInputSchema,
  response: BatchResponseSimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectBatchInputUpsertSchema,
  response: BatchResponseSimplePublicUpsertObjectSchema,
})

export const postCrmObjects202609ObjectTypeMergeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicMergeInputSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeSearchHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicObjectSearchRequestSchema,
  response: CollectionResponseWithTotalSimplePublicObjectSchema,
})

export const getCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
    associations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    properties: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  response: SimplePublicObjectWithAssociationsSchema,
})

export const deleteCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(v.object({ idProperty: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  json: SimplePublicObjectInputSchema,
  response: SimplePublicObjectSchema,
})

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: v.pipe(v.array(AssociationSpecSchema), v.metadata({ examples: [null] })),
    response: LabelsBetweenObjectPairSchema,
  })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })
