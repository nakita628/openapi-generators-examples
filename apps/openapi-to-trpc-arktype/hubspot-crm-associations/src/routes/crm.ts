import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationSpecSchema,
  BatchResponseLabelsBetweenObjectPairSchema,
  BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
  BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
  BatchResponsePublicAssociationMultiWithLabelSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseAssociationSpecWithLabelNoPagingSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  LabelsBetweenObjectPairSchema,
  PublicAssociationDefinitionConfigurationCreateRequestSchema,
  PublicAssociationDefinitionConfigurationUpdateRequestSchema,
  PublicAssociationMultiArchiveSchema,
  PublicAssociationMultiPostSchema,
  PublicAssociationSpecSchema,
  PublicAssociationsForObjectSchema,
  PublicDefaultAssociationMultiPostSchema,
  PublicFetchAssociationsBatchRequestSchema,
  ReportCreationResponseSchema,
  SimplePublicObjectBatchInputForCreateSchema,
  SimplePublicObjectBatchInputSchema,
  SimplePublicObjectBatchInputUpsertSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmAssociations202609DefinitionsConfigurationsAll: t.procedure
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType: t.procedure
    .input(type({ fromObjectType: 'string', toObjectType: 'string' }))
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate:
    t.procedure
      .input(
        type({
          fromObjectType: 'string',
          toObjectType: 'string',
          inputs: type(PublicAssociationDefinitionConfigurationCreateRequestSchema)
            .array()
            .describe(
              'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
            ),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionUserConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge:
    t.procedure
      .input(
        type({
          fromObjectType: 'string',
          toObjectType: 'string',
          inputs: type(PublicAssociationSpecSchema)
            .array()
            .describe(
              'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
            ),
        }),
      )
      .output(BatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate:
    t.procedure
      .input(
        type({
          fromObjectType: 'string',
          toObjectType: 'string',
          inputs: type(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
            .array()
            .describe(
              'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
            ),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609UsageHighUsageReportUserId: t.procedure
    .input(type({ userId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ReportCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchive: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        inputs: type(PublicAssociationMultiArchiveSchema)
          .array()
          .describe(
            'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
          ),
      }),
    )
    .output(BatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefault: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        inputs: type(PublicDefaultAssociationMultiPostSchema)
          .array()
          .describe(
            'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreate: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        inputs: type(PublicAssociationMultiPostSchema)
          .array()
          .describe(
            'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
          ),
      }),
    )
    .output(BatchResponseLabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchive: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        inputs: type(PublicAssociationMultiPostSchema)
          .array()
          .describe(
            'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
          ),
      }),
    )
    .output(BatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchRead: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        inputs: type(PublicFetchAssociationsBatchRequestSchema)
          .array()
          .describe(
            'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicAssociationMultiWithLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(type({ fromObjectType: 'string', toObjectType: 'string' }))
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        associationTypeId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('An integer representing the unique identifier for the association type.'),
        'inverseLabel?': type('string').describe(
          'A string representing the inverse label for the association.',
        ),
        label: type('string').describe('A string representing the label for the association.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      type({
        fromObjectType: 'string',
        toObjectType: 'string',
        'inverseLabel?': type('string').describe(
          'A string representing the inverse label for the association. This property is optional.',
        ),
        label: type('string').describe(
          'A string representing the label for the association. This is a required property.',
        ),
        name: type('string').describe(
          'A string representing the name of the association definition. This is a required property.',
        ),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: t.procedure
    .input(
      type({
        associationTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        fromObjectType: 'string',
        toObjectType: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        type({
          fromObjectId: 'string',
          fromObjectType: 'string',
          toObjectId: 'string',
          toObjectType: 'string',
        }),
      )
      .output(BatchResponsePublicDefaultAssociationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCrmObjects202609ObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        'after?': 'string',
        'archived?': 'boolean',
        'associations?': 'string[]',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
        'propertiesWithHistory?': 'string[]',
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        associations: type(PublicAssociationsForObjectSchema)
          .array()
          .describe(
            "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
          ),
        properties: type({ '[string]': 'string' }).describe(
          'Key-value pairs for setting properties for the new object.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchArchive: t.procedure
    .input(
      type({
        objectType: 'string',
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchCreate: t.procedure
    .input(
      type({
        objectType: 'string',
        inputs: type(SimplePublicObjectBatchInputForCreateSchema)
          .array()
          .describe(
            'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchRead: t.procedure
    .input(
      type({
        objectType: 'string',
        'archived?': 'boolean',
        'idProperty?': type('string').describe(
          'A unique property used to identify objects instead of the default ID.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
          ),
        properties: type('string[]').describe(
          'Key-value pairs for setting properties for the new object.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'Key-value pairs for setting properties for the new object and their histories.',
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchUpdate: t.procedure
    .input(
      type({
        objectType: 'string',
        inputs: type(SimplePublicObjectBatchInputSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchUpsert: t.procedure
    .input(
      type({
        objectType: 'string',
        inputs: type(SimplePublicObjectBatchInputUpsertSchema)
          .array()
          .describe(
            'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeGdprDelete: t.procedure
    .input(
      type({
        objectType: 'string',
        'idProperty?': type('string').describe('ID property'),
        objectId: type('string').describe('ID of the object'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeMerge: t.procedure
    .input(
      type({
        objectType: 'string',
        objectIdToMerge: type('string').describe(
          'The unique identifier of the CRM object that will be merged into the primary object.',
        ),
        primaryObjectId: type('string').describe(
          'The unique identifier of the CRM object that will remain after the merge.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeSearch: t.procedure
    .input(
      type({
        objectType: 'string',
        after: type('string').describe(
          'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
        ),
        filterGroups: type(FilterGroupSchema)
          .array()
          .describe(
            'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
          ),
        limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer specifying the maximum number of results to return per page.',
        ),
        properties: type('string[]').describe(
          'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        'query?': type('string').describe(
          'A string representing a search query to be applied across all searchable properties.',
        ),
        sorts: type('string[]').describe(
          "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
        ),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        'archived?': 'boolean',
        'associations?': 'string[]',
        'idProperty?': 'string',
        'properties?': 'string[]',
        'propertiesWithHistory?': 'string[]',
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(type({ objectId: 'string', objectType: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        'idProperty?': 'string',
        properties: type({ '[string]': 'string' }).describe(
          'Key value pairs representing the properties of the object.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectType: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectType: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
        body: type(AssociationSpecSchema).array(),
      }),
    )
    .output(LabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
