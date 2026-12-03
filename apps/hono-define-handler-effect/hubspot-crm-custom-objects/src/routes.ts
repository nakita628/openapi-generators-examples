import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
}).annotate({ jsonSchemaExamples: [null] })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The main category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'Additional context-specific information related to the error.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'The detailed error objects.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID for the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'URLs linking to documentation or resources associated with the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A human-readable string describing the error and possible remediation steps.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The HTTP status code associated with the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A more specific error category within each main category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A paging cursor token for retrieving subsequent pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that can be used to retrieve the next page results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description: 'A paging cursor token for retrieving previous pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: "A URL that can be used to retrieve the previous pages' results.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const AssociatedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID for the association type.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'The type of associations.',
    jsonSchemaExamples: ['deal_to_contact'],
  }),
}).annotate({
  description: 'Contains the id and type of an association',
  jsonSchemaExamples: [null],
})

export type AssociatedId = Schema.Schema.Type<typeof AssociatedIdSchema>

export const CollectionResponseAssociatedIdSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(AssociatedIdSchema).annotate({ jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseAssociatedId = Schema.Schema.Type<
  typeof CollectionResponseAssociatedIdSchema
>

export const ValueWithTimestampSchema = Schema.Struct({
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable label.', jsonSchemaExamples: [null] }),
  ),
  sourceType: Schema.String.annotate({
    description: 'The property type.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the property was updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who last updated the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({ description: 'The property value.', jsonSchemaExamples: [null] }),
}).annotate({ description: 'Property model that includes timestamp.', jsonSchemaExamples: [null] })

export type ValueWithTimestamp = Schema.Schema.Type<typeof ValueWithTimestampSchema>

export const SimplePublicObjectSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier used for tracing the write request for the object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'Key-value pairs representing the properties of the object along with their history.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL associated with the object.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A simple public object.', jsonSchemaExamples: [null] })

export type SimplePublicObject = Schema.Schema.Type<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(SimplePublicObjectSchema).annotate({ jsonSchemaExamples: [null] }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of available results',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  jsonSchemaExamples: [null],
})

export type CollectionResponseWithTotalSimplePublicObject = Schema.Schema.Type<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const LabelsBetweenObjectPairSchema = Schema.Struct({
  fromObjectId: Schema.String.annotate({
    description: 'Source unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  fromObjectTypeId: Schema.String.annotate({
    description: 'Source object type.',
    jsonSchemaExamples: [null],
  }),
  labels: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    jsonSchemaExamples: [null],
  }),
  toObjectId: Schema.String.annotate({
    description: 'Target unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  toObjectTypeId: Schema.String.annotate({
    description: 'Target object type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description: 'The relationship descriptors applicable between two object types.',
  jsonSchemaExamples: [null],
})

export type LabelsBetweenObjectPair = Schema.Schema.Type<typeof LabelsBetweenObjectPairSchema>

export const PublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type PublicObjectId = Schema.Schema.Type<typeof PublicObjectIdSchema>

export const AssociationSpecSchema = Schema.Struct({
  associationCategory: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description: 'The category of the association, such as "HUBSPOT_DEFINED".',
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID representing the specific type of association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  jsonSchemaExamples: [null],
})

export type AssociationSpec = Schema.Schema.Type<typeof AssociationSpecSchema>

export const PublicAssociationsForObjectSchema = Schema.Struct({
  to: PublicObjectIdSchema,
  types: Schema.Array(AssociationSpecSchema).annotate({ jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationsForObject = Schema.Schema.Type<
  typeof PublicAssociationsForObjectSchema
>

export const BatchResponseSimplePublicObjectSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicObjectSchema).annotate({ jsonSchemaExamples: [null] }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'The status of the batch processing request. The expected value is "COMPLETE".',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'A public object batch response object', jsonSchemaExamples: [null] })

export type BatchResponseSimplePublicObject = Schema.Schema.Type<
  typeof BatchResponseSimplePublicObjectSchema
>

export const FilterSchema = Schema.Struct({
  highValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The upper boundary value when using ranged-based filters.',
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals([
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
  ]).annotate({ description: 'null', jsonSchemaExamples: [null] }),
  propertyName: Schema.String.annotate({
    description: 'The name of the property to apply the filter to.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value to match against the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'The values to match against the property.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  jsonSchemaExamples: [null],
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FilterGroupSchema = Schema.Struct({
  filters: Schema.Array(FilterSchema).annotate({ jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type FilterGroup = Schema.Schema.Type<typeof FilterGroupSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const SimplePublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: ['430001'],
  }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type SimplePublicObjectId = Schema.Schema.Type<typeof SimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = Schema.Struct({
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({ jsonSchemaExamples: [null] }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'Key-value pairs for setting properties for the new object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs for setting properties for the new object and their histories.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
  jsonSchemaExamples: [null],
})

export type BatchReadInputSimplePublicObjectId = Schema.Schema.Type<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const SimplePublicUpsertObjectSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  new: Schema.Boolean.annotate({
    description: 'Whether the property is new.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier used for tracing the write request for the object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'Key-value pairs representing the properties of the object along with their history.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL associated with the object.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description: 'Represents a CRM object that has either been created or updated (upserted)',
  jsonSchemaExamples: [null],
})

export type SimplePublicUpsertObject = Schema.Schema.Type<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of errors that occurred during the operation.',
      jsonSchemaExamples: [10],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicUpsertObjectSchema).annotate({ jsonSchemaExamples: [null] }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'The status of the batch processing request. The expected value is "COMPLETE".',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
  jsonSchemaExamples: [null],
})

export type BatchResponseSimplePublicUpsertObject = Schema.Schema.Type<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchInputSimplePublicObjectIdSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({ jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputSimplePublicObjectId = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of a property whose values are unique for this object',
      jsonSchemaExamples: [null],
    }),
  ),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for tracing the creation request.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectBatchInputUpsert = Schema.Schema.Type<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectBatchInputUpsertSchema).annotate({
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputSimplePublicObjectBatchInputUpsert = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const PublicDefaultAssociationSchema = Schema.Struct({
  associationSpec: AssociationSpecSchema,
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type PublicDefaultAssociation = Schema.Schema.Type<typeof PublicDefaultAssociationSchema>

export const PublicObjectSearchRequestSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A paging cursor token for retrieving subsequent pages.',
    jsonSchemaExamples: [null],
  }),
  filterGroups: Schema.Array(FilterGroupSchema).annotate({
    description: 'Up to 6 groups of filters defining additional query criteria.',
    jsonSchemaExamples: [null],
  }),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The maximum results to return, up to 200 objects.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'A list of property names to include in the response.',
    jsonSchemaExamples: [null],
  }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The search query string, up to 3000 characters.',
      jsonSchemaExamples: [null],
    }),
  ),
  sorts: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'Specifies sorting order based on object properties.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Describes a search request', jsonSchemaExamples: [null] })

export type PublicObjectSearchRequest = Schema.Schema.Type<typeof PublicObjectSearchRequestSchema>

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

export const SimplePublicObjectInputSchema = Schema.Struct({
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the input required to create or update a CRM object, containing an object with property names and their corresponding values.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectInput = Schema.Schema.Type<typeof SimplePublicObjectInputSchema>

export const BatchResponsePublicDefaultAssociationSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of errors that occurred during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicDefaultAssociationSchema).annotate({ jsonSchemaExamples: [null] }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description: 'The response returned after performing a batch operation on associations.',
  jsonSchemaExamples: [null],
})

export type BatchResponsePublicDefaultAssociation = Schema.Schema.Type<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const SimplePublicObjectWithAssociationsSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  associations: Schema.optionalKey(
    Schema.Record(Schema.String, CollectionResponseAssociatedIdSchema).annotate({
      description: 'A list defining relationships with other objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier used for tracing the creation or update request of the object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'Key-value pairs representing the properties of the object along with their history.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL on the API that provide direct navigation to the corresponding UI pages for the connectors.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectWithAssociations = Schema.Schema.Type<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  Schema.Struct({
    paging: Schema.optionalKey(ForwardPagingSchema),
    results: Schema.Array(SimplePublicObjectWithAssociationsSchema).annotate({
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const PublicMergeInputSchema = Schema.Struct({
  objectIdToMerge: Schema.String.annotate({
    description: 'The ID of the object that will be merged into the primary object.',
    jsonSchemaExamples: [null],
  }),
  primaryObjectId: Schema.String.annotate({
    description: 'The ID of the primary object into which another object will be merged.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Input data for merging two records.', jsonSchemaExamples: [null] })

export type PublicMergeInput = Schema.Schema.Type<typeof PublicMergeInputSchema>

export const SimplePublicObjectBatchInputSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
    jsonSchemaExamples: [null],
  }),
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of a property whose values are unique for this object',
      jsonSchemaExamples: ['my_unique_property_name'],
    }),
  ),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for tracing the request.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectBatchInput = Schema.Schema.Type<
  typeof SimplePublicObjectBatchInputSchema
>

export const BatchInputSimplePublicObjectBatchInputSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectBatchInputSchema).annotate({ jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputSimplePublicObjectBatchInput = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const SimplePublicObjectBatchInputForCreateSchema = Schema.Struct({
  associations: Schema.Array(PublicAssociationsForObjectSchema).annotate({
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier used for tracing the creation or update request of the object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'An input object that contains a collection of objects to be created together in a batch.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectBatchInputForCreate = Schema.Schema.Type<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectInputForCreateSchema = Schema.Struct({
  associations: Schema.Array(PublicAssociationsForObjectSchema).annotate({
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs for setting properties for the new object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectInputForCreate = Schema.Schema.Type<
  typeof SimplePublicObjectInputForCreateSchema
>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectBatchInputForCreateSchema).annotate({
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputSimplePublicObjectBatchInputForCreate = Schema.Schema.Type<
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
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(BatchResponsePublicDefaultAssociationSchema),
  })

export const getCrmObjects202609ObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      associations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [null] }),
      properties: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      propertiesWithHistory: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  ),
})

export const postCrmObjects202609ObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(SimplePublicObjectInputForCreateSchema),
  response: Schema.toStandardSchemaV1(SimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectIdSchema),
})

export const postCrmObjects202609ObjectTypeBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputForCreateSchema),
  response: Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeBatchReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchReadInputSimplePublicObjectIdSchema),
  response: Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputSchema),
  response: Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputUpsertSchema),
  response: Schema.toStandardSchemaV1(BatchResponseSimplePublicUpsertObjectSchema),
})

export const postCrmObjects202609ObjectTypeMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicMergeInputSchema),
  response: Schema.toStandardSchemaV1(SimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicObjectSearchRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalSimplePublicObjectSchema),
})

export const getCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      associations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      properties: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      propertiesWithHistory: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SimplePublicObjectWithAssociationsSchema),
})

export const deleteCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(SimplePublicObjectInputSchema),
  response: Schema.toStandardSchemaV1(SimplePublicObjectSchema),
})

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Array(AssociationSpecSchema).annotate({ jsonSchemaExamples: [null] }),
    ),
    response: Schema.toStandardSchemaV1(LabelsBetweenObjectPairSchema),
  })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })
