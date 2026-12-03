import { t } from 'elysia'

export const AssociationDefinitionSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({ example: null, description: 'When the association was defined.' }),
    ),
    fromObjectTypeId: t.String({
      example: null,
      description: 'ID of the primary object type to link from.',
    }),
    id: t.String({ example: null, description: 'A unique ID for this association.' }),
    name: t.Optional(
      t.String({ example: null, description: 'A unique name for this association.' }),
    ),
    toObjectTypeId: t.String({
      example: null,
      description: 'ID of the target object type ID to link to.',
    }),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'When the association was last updated.' }),
    ),
  },
  { example: null, description: 'The definition of an association' },
)

export const AssociationDefinitionEggSchema = t.Object(
  {
    fromObjectTypeId: t.String({
      example: null,
      description: 'ID of the primary object type to link from.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A unique name for this association.' }),
    ),
    toObjectTypeId: t.String({
      example: null,
      description: 'ID of the target object type ID to link to.',
    }),
  },
  { example: null },
)

export const ObjectTypeDefinitionLabelsSchema = t.Object(
  {
    plural: t.Optional(
      t.String({
        example: null,
        description: 'The word for multiple objects. (There’s no way to change this later.)',
      }),
    ),
    singular: t.Optional(
      t.String({
        example: null,
        description: 'The word for one object. (There’s no way to change this later.)',
      }),
    ),
  },
  { example: null },
)

export const PropertyModificationMetadataSchema = t.Object(
  {
    archivable: t.Boolean({
      example: null,
      description: 'Indicates whether the property can be archived.',
    }),
    readOnlyDefinition: t.Boolean({
      example: null,
      description: "Indicates whether the property's definition is read-only.",
    }),
    readOnlyOptions: t.Optional(
      t.Boolean({
        example: null,
        description: "Indicates whether the property's options are read-only.",
      }),
    ),
    readOnlyValue: t.Boolean({
      example: null,
      description: "Indicates whether the property's value is read-only.",
    }),
  },
  { example: null },
)

export const OptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the option.' }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      }),
    ),
    hidden: t.Boolean({
      example: null,
      description: 'Hidden options will not be displayed in HubSpot.',
    }),
    label: t.String({
      example: null,
      description: 'A human-readable option label that will be shown in HubSpot.',
    }),
    value: t.String({
      example: null,
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
    }),
  },
  { example: null, description: 'A HubSpot property option' },
)

export const PropertySchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({ example: null, description: 'Whether or not the property is archived.' }),
    ),
    archivedAt: t.Optional(
      t.Date({ example: null, description: 'When the property was archived.' }),
    ),
    calculated: t.Optional(
      t.Boolean({
        example: null,
        description:
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
      }),
    ),
    calculationFormula: t.Optional(
      t.String({
        example: null,
        description:
          'The formula used to calculate the value of this property, if it is a calculated property.',
      }),
    ),
    createdAt: t.Optional(t.Date({ example: null, description: 'When the property was created' })),
    createdUserId: t.Optional(
      t.String({
        example: null,
        description:
          'The internal ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
      }),
    ),
    currencyPropertyName: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the property that defines the currency for this property, if applicable.',
      }),
    ),
    dataSensitivity: t.Optional(
      t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
        example: null,
        description:
          "The sensitivity level of the data stored in this property, such as 'sensitive' or 'highly_sensitive'.",
        default: undefined,
      }),
    ),
    dateDisplayHint: t.Optional(
      t.UnionEnum(['absolute', 'absolute_with_relative', 'time_since', 'time_until'], {
        example: null,
        description:
          "Controls how date properties are displayed in the HubSpot UI, with options such as 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
        default: undefined,
      }),
    ),
    description: t.String({
      example: null,
      description: 'A description of the property that will be shown as help text in HubSpot.',
    }),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
      }),
    ),
    externalOptions: t.Optional(
      t.Boolean({
        example: null,
        description:
          'For default properties, true indicates that the options are stored externally to the property settings.',
      }),
    ),
    fieldType: t.String({
      example: null,
      description: 'Controls how the property appears in HubSpot.',
    }),
    formField: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether or not the property can be used in a HubSpot form.',
      }),
    ),
    groupName: t.String({
      example: null,
      description: 'The name of the property group the property belongs to.',
    }),
    hasUniqueValue: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
      }),
    ),
    hidden: t.Optional(
      t.Boolean({ example: false, description: "Hidden options won't be shown in HubSpot." }),
    ),
    hubspotDefined: t.Optional(
      t.Boolean({
        example: null,
        description: 'This will be true for default object properties built into HubSpot.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A human-readable property label that will be shown in HubSpot.',
    }),
    modificationMetadata: t.Optional(PropertyModificationMetadataSchema),
    name: t.String({
      example: null,
      description:
        'The internal property name, which must be used when referencing the property via the API.',
    }),
    numberDisplayHint: t.Optional(
      t.UnionEnum(
        ['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'],
        {
          example: null,
          description:
            "A hint for how number values should be displayed, with options like 'formatted' or 'currency'.",
          default: undefined,
        },
      ),
    ),
    options: t.Array(OptionSchema, {
      example: null,
      description:
        'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
    }),
    referencedObjectType: t.Optional(
      t.String({
        example: null,
        description: "If this property is related to other object(s), they'll be listed here.",
      }),
    ),
    sensitiveDataCategories: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of categories that describe the types of sensitive data contained in this property.',
      }),
    ),
    showCurrencySymbol: t.Optional(
      t.Boolean({
        example: null,
        description:
          'Whether the property will display the currency symbol set in the account settings.',
      }),
    ),
    textDisplayHint: t.Optional(
      t.UnionEnum(
        [
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ],
        {
          example: null,
          description:
            "A hint for how text values should be displayed, with options like 'email' or 'phone_number'.",
          default: undefined,
        },
      ),
    ),
    type: t.String({ example: null, description: 'The property data type.' }),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'When the object type was last updated.' }),
    ),
    updatedUserId: t.Optional(
      t.String({
        example: null,
        description:
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
      }),
    ),
  },
  { example: null, description: 'A HubSpot property' },
)

export const ObjectSchemaSchema = t.Object(
  {
    allowsSensitiveProperties: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the object schema allows sensitive properties.',
    }),
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the object schema is archived.',
    }),
    associations: t.Array(AssociationDefinitionSchema, {
      example: null,
      description: 'Associations defined for a given object type.',
    }),
    createdAt: t.Optional(
      t.Date({ example: null, description: 'When the object schema was created.' }),
    ),
    createdByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the user who created the object schema.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a description of the object schema.',
      }),
    ),
    fullyQualifiedName: t.String({
      example: null,
      description: 'An assigned unique ID for the object, including portal ID and object name.',
    }),
    id: t.String({
      example: null,
      description:
        "A unique ID for this schema's object type. Will be defined as {meta-type}-{unique ID}.",
    }),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: t.String({ example: null, description: "A unique name for the schema's object type." }),
    objectTypeId: t.String({
      example: null,
      description: 'A string representing the type ID of the object.',
    }),
    primaryDisplayProperty: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      }),
    ),
    properties: t.Array(PropertySchema, {
      example: null,
      description: 'Properties defined for this object type.',
    }),
    requiredProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The names of properties that should be **required** when creating an object of this type.',
    }),
    searchableProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
    }),
    secondaryDisplayProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
    }),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'When the object schema was last updated.' }),
    ),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the ID of the user who last updated the object schema.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponseObjectSchemaNoPagingSchema = t.Object(
  {
    results: t.Array(ObjectSchemaSchema, {
      example: null,
      description:
        'An array of object schemas, each represented by an ObjectSchema. This property contains the list of schemas returned by the API call.',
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

export const ObjectSchemaBatchReadRequestSchema = t.Object(
  {
    includeAssociationDefinitions: t.Boolean({
      example: null,
      description: 'Indicates whether to include association definitions in the response.',
    }),
    includeAuditMetadata: t.Boolean({
      example: null,
      description: 'Indicates whether to include audit metadata in the response.',
    }),
    includePropertyDefinitions: t.Boolean({
      example: null,
      description: 'Indicates whether to include property definitions in the response.',
    }),
    inputs: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the identifiers of the object schemas to be read.',
    }),
  },
  { example: null },
)

export const OptionInputSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the option.' }),
    ),
    displayOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
    }),
    hidden: t.Boolean({ example: null, description: "Hidden options won't be shown in HubSpot." }),
    label: t.String({
      example: null,
      description: 'A human-readable option label that will be shown in HubSpot.',
    }),
    value: t.String({
      example: null,
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
    }),
  },
  { example: null },
)

export const ObjectTypePropertyCreateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A description of the property that will be shown as help text in HubSpot.',
      }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
      }),
    ),
    externalOptionsReferenceType: t.Optional(
      t.String({
        example: null,
        description:
          'Specifies the reference type for external options associated with the property.',
      }),
    ),
    fieldType: t.String({
      example: null,
      description: 'Controls how the property appears in HubSpot.',
    }),
    formField: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether the property can be used in a HubSpot form.',
      }),
    ),
    groupName: t.Optional(
      t.String({ example: null, description: 'The name of the group this property belongs to.' }),
    ),
    hasUniqueValue: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
      }),
    ),
    hidden: t.Optional(
      t.Boolean({ example: null, description: "Hidden options won't be shown in HubSpot." }),
    ),
    label: t.String({
      example: null,
      description: 'A human-readable property label that will be shown in HubSpot.',
    }),
    name: t.String({
      example: null,
      description:
        'The internal property name, which must be used when referencing the property from the API.',
    }),
    numberDisplayHint: t.Optional(
      t.UnionEnum(
        ['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'],
        {
          example: null,
          description: 'Controls how numeric properties are formatted in the HubSpot UI',
          default: undefined,
        },
      ),
    ),
    optionSortStrategy: t.Optional(
      t.UnionEnum(['ALPHABETICAL', 'DISPLAY_ORDER'], {
        example: null,
        description: 'Controls how the property options will be sorted in the HubSpot UI.',
        default: undefined,
      }),
    ),
    options: t.Optional(
      t.Array(OptionInputSchema, {
        example: null,
        description:
          'A list of available options for the property. This field is only required for enumerated properties.',
      }),
    ),
    referencedObjectType: t.Optional(
      t.String({
        example: null,
        description:
          'Defines the options this property will return, e.g. OWNER would return name of users on the portal.',
      }),
    ),
    searchableInGlobalSearch: t.Optional(
      t.Boolean({
        example: null,
        description:
          'Allow users to search for information entered to this field (limited to 3 properties)',
      }),
    ),
    showCurrencySymbol: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether the property will display the currency symbol in the HubSpot UI.',
      }),
    ),
    textDisplayHint: t.Optional(
      t.UnionEnum(
        [
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ],
        {
          example: null,
          description: 'Controls how text properties are formatted in the HubSpot UI',
          default: undefined,
        },
      ),
    ),
    type: t.UnionEnum(
      ['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'],
      { example: null, description: 'The data type of the property.', default: undefined },
    ),
  },
  { example: null },
)

export const ObjectSchemaEggSchema = t.Object(
  {
    allowsSensitiveProperties: t.Boolean({
      example: null,
      description:
        'Determines if the object type can include properties that are marked as sensitive.',
    }),
    associatedObjects: t.Array(t.String({ example: null }), {
      example: null,
      description: 'Associations defined for this object type.',
    }),
    description: t.Optional(
      t.String({ example: null, description: 'A brief explanation of the object type.' }),
    ),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: t.String({
      example: null,
      description: 'A unique name for this object. For internal use only.',
    }),
    primaryDisplayProperty: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      }),
    ),
    properties: t.Array(ObjectTypePropertyCreateSchema, {
      example: null,
      description: 'Properties defined for this object type.',
    }),
    requiredProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The names of properties that should be **required** when creating an object of this type.',
    }),
    searchableProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
    }),
    secondaryDisplayProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
    }),
    shouldCreateSameObjectAssociation: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether associations should be created between objects of the same type.',
    }),
  },
  { example: null },
)

export const ObjectTypeDefinitionSchema = t.Object(
  {
    allowsSensitiveProperties: t.Boolean({
      example: null,
      description:
        'Indicates whether the object type allows properties that contain sensitive data.',
    }),
    archived: t.Boolean({
      example: null,
      description: 'Indicates whether the object type is archived.',
    }),
    createdAt: t.Optional(
      t.Date({ example: null, description: 'When the object type was created.' }),
    ),
    description: t.Optional(
      t.String({ example: null, description: 'A description of the object type.' }),
    ),
    fullyQualifiedName: t.String({
      example: null,
      description: 'An assigned unique ID for the object, including portal ID and object name.',
    }),
    id: t.String({
      example: null,
      description: 'A unique ID for this object type. Will be defined as {meta-type}-{unique ID}.',
    }),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: t.String({
      example: null,
      description: 'A unique name for this object. For internal use only.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'A unique identifier for the object type.',
    }),
    portalId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the account that this object type is specific to.',
      }),
    ),
    primaryDisplayProperty: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      }),
    ),
    requiredProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The names of properties that should be **required** when creating an object of this type.',
    }),
    searchableProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
    }),
    secondaryDisplayProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
    }),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'When the object type was last updated.' }),
    ),
  },
  { example: null },
)

export const ObjectTypeDefinitionPatchSchema = t.Object(
  {
    allowsSensitiveProperties: t.Optional(
      t.Boolean({
        example: null,
        description:
          'Determines if the object type can include properties that are marked as sensitive.',
      }),
    ),
    clearDescription: t.Boolean({
      example: null,
      description: 'Indicates whether the description of the object type should be cleared.',
    }),
    description: t.Optional(
      t.String({ example: null, description: 'A brief explanation of the object type.' }),
    ),
    labels: t.Optional(ObjectTypeDefinitionLabelsSchema),
    primaryDisplayProperty: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      }),
    ),
    requiredProperties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'The names of properties that should be **required** when creating an object of this type.',
      }),
    ),
    restorable: t.Optional(
      t.Boolean({
        example: null,
        description: 'Specifies if the object type can be restored after being deleted.',
      }),
    ),
    searchableProperties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      }),
    ),
    secondaryDisplayProperties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      }),
    ),
  },
  { example: null },
)
