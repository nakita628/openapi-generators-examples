import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationDefinitionSchema,
  AttentionSpanEventRequestSchema,
  AttentionSpanEventSchema,
  BatchResponsePropertySchema,
  BulkIntegratorObjectCreationResponseSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  CollectionResponsePropertyGroupNoPagingSchema,
  CollectionResponsePropertyNoPagingSchema,
  EndpointsSchema,
  EventVisibilityChangeSchema,
  EventVisibilityResponseSchema,
  IntegratorOEmbedDomainModelSchema,
  MediaBridgeProviderRegistrationResponseSchema,
  MediaPlayedEventRequestSchema,
  MediaPlayedEventSchema,
  MediaPlayedPercentageEventRequestSchema,
  MediaPlayedPercentageEventSchema,
  OEmbedDomainsCollectionResponseSchema,
  ObjectDefinitionResponseSchema,
  ObjectSchemaSchema,
  ObjectTypeDefinitionLabelsSchema,
  ObjectTypeDefinitionSchema,
  OptionInputSchema,
  PropertyCreateSchema,
  PropertyGroupSchema,
  PropertyNameSchema,
  PropertySchema,
} from '../components'

const t = initTRPC.create()

export const mediaBridgeRouter = t.router({
  postMediaBridge202609EventsAttentionSpan: t.procedure
    .input(AttentionSpanEventRequestSchema)
    .output(AttentionSpanEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609EventsMediaPlayed: t.procedure
    .input(MediaPlayedEventRequestSchema)
    .output(MediaPlayedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609EventsMediaPlayedPercent: t.procedure
    .input(MediaPlayedPercentageEventRequestSchema)
    .output(MediaPlayedPercentageEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        'archived?': 'boolean',
        'properties?': 'string',
      }),
    )
    .output(CollectionResponsePropertyNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        'calculationFormula?': type('string').describe(
          "A string representing the formula used to calculate the property's value, applicable for calculated properties.",
        ),
        'currencyPropertyName?': type('string').describe(
          'A string that specifies the name of the property used to determine the currency for currency-type properties.',
        ),
        'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
          "A string indicating the sensitivity level of the data, such as 'PII' (Personally Identifiable Information).",
        ),
        'description?': type('string').describe(
          'A string providing a description of the property, explaining its purpose or usage.',
        ),
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'An integer that determines the order in which the property is displayed relative to other properties.',
        ),
        'externalOptions?': type('boolean').describe(
          'A boolean that specifies whether the property options are managed externally.',
        ),
        fieldType: type(
          "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
        ).describe(
          "A string indicating the field type for the property, such as 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', or 'textarea'.",
        ),
        'formField?': type('boolean').describe(
          'A boolean indicating whether the property is available for use in forms.',
        ),
        groupName: type('string').describe(
          'The name of the group to which the property belongs, represented as a string.',
        ),
        'hasUniqueValue?': type('boolean').describe(
          'A boolean indicating whether the property must have a unique value across all records.',
        ),
        'hidden?': type('boolean').describe(
          'A boolean that specifies whether the property is hidden from user interfaces.',
        ),
        label: type('string').describe(
          'A string representing the display label for the property, used in user interfaces.',
        ),
        name: type('string').describe(
          'The unique name of the property. It is a string that identifies the property within the object type.',
        ),
        'numberDisplayHint?': type(
          "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
        ).describe(
          "A string that provides a hint for displaying number properties, such as 'unformatted', 'formatted', 'currency', 'percentage', 'duration', or 'probability'.",
        ),
        'options?': type(OptionInputSchema)
          .array()
          .describe(
            "An array of OptionInput objects, specifying the options available for properties of type 'enumeration'.",
          ),
        'referencedObjectType?': type('string').describe(
          'A string that denotes the object type referenced by the property, if applicable.',
        ),
        'showCurrencySymbol?': type('boolean').describe(
          'A boolean indicating whether to display a currency symbol for currency-type properties.',
        ),
        'textDisplayHint?': type(
          "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
        ).describe(
          "A string that provides a hint for displaying text properties, such as 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', or 'postal_code'.",
        ),
        type: type(
          "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
        ).describe(
          "The data type of the property, which can be one of 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', or 'string'.",
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchive: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        inputs: type(PropertyNameSchema)
          .array()
          .describe(
            'An array of property names to be processed in the batch operation. Each item in the array is expected to be a string representing a property name.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreate: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        inputs: type(PropertyCreateSchema)
          .array()
          .describe(
            'An array of PropertyCreate objects, each representing a property to be created. This is a required field.',
          ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchRead: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        archived: type('boolean').describe(
          'A boolean indicating whether to include archived properties in the batch read. Defaults to false if not specified.',
        ),
        dataSensitivity: type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
          'A string representing the sensitivity level of the data being accessed. This property helps in determining the security measures needed for handling the data.',
        ),
        inputs: type(PropertyNameSchema)
          .array()
          .describe(
            'An array of strings, each representing a property name to be included in the batch read operation.',
          ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
      }),
    )
    .output(CollectionResponsePropertyGroupNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'An integer representing the order in which the property group should be displayed relative to other groups.',
        ),
        label: type('string').describe(
          'The display label for the property group. This is a string that is shown in the user interface to represent the group.',
        ),
        name: type('string').describe(
          'The unique name of the property group. This is a string that identifies the group within the system.',
        ),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        groupName: 'string',
        objectType: 'string',
      }),
    )
    .output(PropertyGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        groupName: 'string',
        objectType: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        groupName: 'string',
        objectType: 'string',
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('An integer indicating the display order of the property group.'),
        'label?': type('string').describe('A string representing the label of the property group.'),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        propertyName: 'string',
        'archived?': 'boolean',
        'properties?': 'string',
      }),
    )
    .output(PropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        propertyName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        propertyName: 'string',
        'calculationFormula?': type('string').describe(
          "A string representing the formula used for calculating the property's value.",
        ),
        'currencyPropertyName?': type('string').describe(
          'A string representing the name of the currency property associated with this property.',
        ),
        'description?': type('string').describe(
          'A string providing a description of the property.',
        ),
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('An integer indicating the display order of the property.'),
        'fieldType?': type(
          "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
        ).describe(
          "A string specifying the field type of the property. Valid values include 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', and 'textarea'.",
        ),
        'formField?': type('boolean').describe(
          'A boolean indicating whether the property is a form field.',
        ),
        'groupName?': type('string').describe(
          'A string representing the name of the group to which the property belongs.',
        ),
        'hasUniqueValue?': type('boolean').describe(
          'A boolean indicating whether the property has a unique value.',
        ),
        'hidden?': type('boolean').describe('A boolean indicating whether the property is hidden.'),
        'label?': type('string').describe(
          'A string representing the display label for the property.',
        ),
        'numberDisplayHint?': type(
          "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
        ).describe(
          "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
        ),
        'options?': type(OptionInputSchema)
          .array()
          .describe(
            'An array of OptionInput objects representing the options available for the property.',
          ),
        'showCurrencySymbol?': type('boolean').describe(
          'A boolean indicating whether to show the currency symbol for the property.',
        ),
        'textDisplayHint?': type(
          "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
        ).describe(
          "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        ),
        'type?': type(
          "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
        ).describe(
          "A string indicating the data type of the property. Valid values include 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', and 'string'.",
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemas: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'archived?': 'boolean',
      }),
    )
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
      }),
    )
    .output(ObjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        'allowsSensitiveProperties?': type('boolean').describe(
          'A boolean that specifies if the object type allows properties marked as sensitive.',
        ),
        clearDescription: type('boolean').describe(
          'A boolean indicating whether the description should be cleared or reset.',
        ),
        'description?': type('string').describe(
          'A string providing a description of the object type.',
        ),
        'labels?': ObjectTypeDefinitionLabelsSchema,
        'primaryDisplayProperty?': type('string').describe(
          'A string that identifies the primary property used for displaying the object.',
        ),
        'requiredProperties?': type('string[]').describe(
          'An array of strings indicating which properties are required for the object type.',
        ),
        'restorable?': type('boolean').describe(
          'A boolean indicating whether the object type can be restored after deletion.',
        ),
        'searchableProperties?': type('string[]').describe(
          'An array of strings specifying which properties can be used in search queries.',
        ),
        'secondaryDisplayProperties?': type('string[]').describe(
          'An array of strings that list additional properties used for displaying the object.',
        ),
      }),
    )
    .output(ObjectTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSchemasObjectTypeAssociations: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectType: 'string',
        fromObjectTypeId: type('string').describe(
          'The unique identifier for the object type from which the association originates.',
        ),
        'name?': type('string').describe(
          'The name of the association, used to identify and reference the relationship.',
        ),
        toObjectTypeId: type('string').describe(
          'The unique identifier for the object type to which the association is directed.',
        ),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        associationId: 'string',
        objectType: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaBridge202609AppIdSettings: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'allowImportOnDisconnect?': type('boolean').describe(
          'A boolean indicating whether import is allowed when the connection is disconnected.',
        ),
        'moduleName?': type('string').describe(
          'The module name associated with the media bridge provider. It is a string value.',
        ),
        'name?': type('string').describe(
          'The name of the media bridge provider. It is a string value.',
        ),
        updatedAt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
          ),
      }),
    )
    .output(MediaBridgeProviderRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EventVisibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        eventType: type(
          "'ALL' | 'ATTENTION_SPAN' | 'MEDIA_PLAYS' | 'MEDIA_PLAYS_PERCENT'",
        ).describe(
          'A string representing the type of event whose visibility settings are being changed.',
        ),
        'showInReporting?': type('boolean').describe(
          'A boolean indicating whether the event should be included in reporting.',
        ),
        'showInTimeline?': type('boolean').describe(
          'A boolean indicating whether the event should be displayed in the timeline.',
        ),
        'showInWorkflows?': type('boolean').describe(
          'A boolean indicating whether the event should be available for use in workflows.',
        ),
        updatedAt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A string representing the date and time when the visibility settings were last updated, in ISO 8601 format.',
          ),
      }),
    )
    .output(EventVisibilityChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsObjectDefinitions: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        mediaTypes: type("'VIDEO' | 'AUDIO' | 'DOCUMENT' | 'OTHER' | 'IMAGE'")
          .array()
          .describe(
            "An array of strings representing the types of media objects that can be created. Valid values include 'VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', and 'IMAGE'.",
          ),
      }),
    )
    .output(BulkIntegratorObjectCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        mediaType: "'AUDIO' | 'DOCUMENT' | 'IMAGE' | 'OTHER' | 'VIDEO'",
        'includeFullDefinition?': 'boolean',
      }),
    )
    .output(ObjectDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'domainPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(OEmbedDomainsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        endpoints: EndpointsSchema,
        'portalId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
        ),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'domainPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        oEmbedDomainId: 'string',
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        oEmbedDomainId: 'string',
        endpoints: EndpointsSchema,
        'portalId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
        ),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsRegister: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'allowImportOnDisconnect?': type('boolean').describe(
          'A boolean indicating whether import is allowed when the connection is disconnected.',
        ),
        'moduleName?': type('string').describe(
          'The module name associated with the media bridge provider. It is a string value.',
        ),
        'name?': type('string').describe(
          'The name of the media bridge provider. It is a string value.',
        ),
        updatedAt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
          ),
      }),
    )
    .output(MediaBridgeProviderRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsVideoAssociationDefinition: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
