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

export const AssociationDefinitionSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the association was defined.',
        examples: [null],
      }),
    ),
    fromObjectTypeId: Type.String({
      description: 'ID of the primary object type to link from.',
      examples: [null],
    }),
    id: Type.String({ description: 'A unique ID for this association.', examples: [null] }),
    name: Type.Optional(
      Type.String({ description: 'A unique name for this association.', examples: [null] }),
    ),
    toObjectTypeId: Type.String({
      description: 'ID of the target object type ID to link to.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the association was last updated.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'AssociationDefinition',
    description: 'The definition of an association',
    examples: [null],
  },
)

export type AssociationDefinition = Static<typeof AssociationDefinitionSchema>

export const AssociationDefinitionEggSchema = Type.Object(
  {
    fromObjectTypeId: Type.String({
      description: 'ID of the primary object type to link from.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({ description: 'A unique name for this association.', examples: [null] }),
    ),
    toObjectTypeId: Type.String({
      description: 'ID of the target object type ID to link to.',
      examples: [null],
    }),
  },
  { ref: 'AssociationDefinitionEgg', examples: [null] },
)

export type AssociationDefinitionEgg = Static<typeof AssociationDefinitionEggSchema>

export const ObjectTypeDefinitionLabelsSchema = Type.Object(
  {
    plural: Type.Optional(
      Type.String({
        description: 'The word for multiple objects. (There’s no way to change this later.)',
        examples: [null],
      }),
    ),
    singular: Type.Optional(
      Type.String({
        description: 'The word for one object. (There’s no way to change this later.)',
        examples: [null],
      }),
    ),
  },
  { ref: 'ObjectTypeDefinitionLabels', examples: [null] },
)

export type ObjectTypeDefinitionLabels = Static<typeof ObjectTypeDefinitionLabelsSchema>

export const PropertyModificationMetadataSchema = Type.Object(
  {
    archivable: Type.Boolean({
      description: 'Indicates whether the property can be archived.',
      examples: [null],
    }),
    readOnlyDefinition: Type.Boolean({
      description: "Indicates whether the property's definition is read-only.",
      examples: [null],
    }),
    readOnlyOptions: Type.Optional(
      Type.Boolean({
        description: "Indicates whether the property's options are read-only.",
        examples: [null],
      }),
    ),
    readOnlyValue: Type.Boolean({
      description: "Indicates whether the property's value is read-only.",
      examples: [null],
    }),
  },
  { ref: 'PropertyModificationMetadata', examples: [null] },
)

export type PropertyModificationMetadata = Static<typeof PropertyModificationMetadataSchema>

export const OptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the option.', examples: [null] }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    hidden: Type.Boolean({
      description: 'Hidden options will not be displayed in HubSpot.',
      examples: [null],
    }),
    label: Type.String({
      description: 'A human-readable option label that will be shown in HubSpot.',
      examples: [null],
    }),
    value: Type.String({
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
      examples: [null],
    }),
  },
  { ref: 'Option', description: 'A HubSpot property option', examples: [null] },
)

export type Option = Static<typeof OptionSchema>

export const PropertySchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether or not the property is archived.', examples: [null] }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the property was archived.',
        examples: [null],
      }),
    ),
    calculated: Type.Optional(
      Type.Boolean({
        description:
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
        examples: [null],
      }),
    ),
    calculationFormula: Type.Optional(
      Type.String({
        description:
          'The formula used to calculate the value of this property, if it is a calculated property.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the property was created',
        examples: [null],
      }),
    ),
    createdUserId: Type.Optional(
      Type.String({
        description:
          'The internal ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
        examples: [null],
      }),
    ),
    currencyPropertyName: Type.Optional(
      Type.String({
        description:
          'The name of the property that defines the currency for this property, if applicable.',
        examples: [null],
      }),
    ),
    dataSensitivity: Type.Optional(
      Type.Union(
        [
          Type.Literal('highly_sensitive'),
          Type.Literal('non_sensitive'),
          Type.Literal('sensitive'),
        ],
        {
          description:
            "The sensitivity level of the data stored in this property, such as 'sensitive' or 'highly_sensitive'.",
          examples: [null],
        },
      ),
    ),
    dateDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('absolute'),
          Type.Literal('absolute_with_relative'),
          Type.Literal('time_since'),
          Type.Literal('time_until'),
        ],
        {
          description:
            "Controls how date properties are displayed in the HubSpot UI, with options such as 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
          examples: [null],
        },
      ),
    ),
    description: Type.String({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      examples: [null],
    }),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
        examples: [null],
      }),
    ),
    externalOptions: Type.Optional(
      Type.Boolean({
        description:
          'For default properties, true indicates that the options are stored externally to the property settings.',
        examples: [null],
      }),
    ),
    fieldType: Type.String({
      description: 'Controls how the property appears in HubSpot.',
      examples: [null],
    }),
    formField: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the property can be used in a HubSpot form.',
        examples: [null],
      }),
    ),
    groupName: Type.String({
      description: 'The name of the property group the property belongs to.',
      examples: [null],
    }),
    hasUniqueValue: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({ description: "Hidden options won't be shown in HubSpot.", examples: [false] }),
    ),
    hubspotDefined: Type.Optional(
      Type.Boolean({
        description: 'This will be true for default object properties built into HubSpot.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A human-readable property label that will be shown in HubSpot.',
      examples: [null],
    }),
    modificationMetadata: Type.Optional(PropertyModificationMetadataSchema),
    name: Type.String({
      description:
        'The internal property name, which must be used when referencing the property via the API.',
      examples: [null],
    }),
    numberDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('duration'),
          Type.Literal('formatted'),
          Type.Literal('percentage'),
          Type.Literal('probability'),
          Type.Literal('unformatted'),
        ],
        {
          description:
            "A hint for how number values should be displayed, with options like 'formatted' or 'currency'.",
          examples: [null],
        },
      ),
    ),
    options: Type.Array(OptionSchema, {
      description:
        'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
      examples: [null],
    }),
    referencedObjectType: Type.Optional(
      Type.String({
        description: "If this property is related to other object(s), they'll be listed here.",
        examples: [null],
      }),
    ),
    sensitiveDataCategories: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of categories that describe the types of sensitive data contained in this property.',
        examples: [null],
      }),
    ),
    showCurrencySymbol: Type.Optional(
      Type.Boolean({
        description:
          'Whether the property will display the currency symbol set in the account settings.',
        examples: [null],
      }),
    ),
    textDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('domain_name'),
          Type.Literal('email'),
          Type.Literal('ip_address'),
          Type.Literal('multi_line'),
          Type.Literal('phone_number'),
          Type.Literal('physical_address'),
          Type.Literal('postal_code'),
          Type.Literal('unformatted_single_line'),
        ],
        {
          description:
            "A hint for how text values should be displayed, with options like 'email' or 'phone_number'.",
          examples: [null],
        },
      ),
    ),
    type: Type.String({ description: 'The property data type.', examples: [null] }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the object type was last updated.',
        examples: [null],
      }),
    ),
    updatedUserId: Type.Optional(
      Type.String({
        description:
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
        examples: [null],
      }),
    ),
  },
  { ref: 'Property', description: 'A HubSpot property', examples: [null] },
)

export type Property = Static<typeof PropertySchema>

export const ObjectSchemaSchema = Type.Object(
  {
    allowsSensitiveProperties: Type.Boolean({
      description: 'A boolean indicating whether the object schema allows sensitive properties.',
      examples: [null],
    }),
    archived: Type.Boolean({
      description: 'A boolean indicating whether the object schema is archived.',
      examples: [null],
    }),
    associations: Type.Array(AssociationDefinitionSchema, {
      description: 'Associations defined for a given object type.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the object schema was created.',
        examples: [null],
      }),
    ),
    createdByUserId: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of the user who created the object schema.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the object schema.',
        examples: [null],
      }),
    ),
    fullyQualifiedName: Type.String({
      description: 'An assigned unique ID for the object, including portal ID and object name.',
      examples: [null],
    }),
    id: Type.String({
      description:
        "A unique ID for this schema's object type. Will be defined as {meta-type}-{unique ID}.",
      examples: [null],
    }),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: Type.String({
      description: "A unique name for the schema's object type.",
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'A string representing the type ID of the object.',
      examples: [null],
    }),
    primaryDisplayProperty: Type.Optional(
      Type.String({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    ),
    properties: Type.Array(PropertySchema, {
      description: 'Properties defined for this object type.',
      examples: [null],
    }),
    requiredProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      examples: [null],
    }),
    searchableProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      examples: [null],
    }),
    secondaryDisplayProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the object schema was last updated.',
        examples: [null],
      }),
    ),
    updatedByUserId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the ID of the user who last updated the object schema.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ObjectSchema', examples: [null] },
)

export type ObjectSchema = Static<typeof ObjectSchemaSchema>

export const CollectionResponseObjectSchemaNoPagingSchema = Type.Object(
  {
    results: Type.Array(ObjectSchemaSchema, {
      description:
        'An array of object schemas, each represented by an ObjectSchema. This property contains the list of schemas returned by the API call.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseObjectSchemaNoPaging', examples: [null] },
)

export type CollectionResponseObjectSchemaNoPaging = Static<
  typeof CollectionResponseObjectSchemaNoPagingSchema
>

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

export const ObjectSchemaBatchReadRequestSchema = Type.Object(
  {
    includeAssociationDefinitions: Type.Boolean({
      description: 'Indicates whether to include association definitions in the response.',
      examples: [null],
    }),
    includeAuditMetadata: Type.Boolean({
      description: 'Indicates whether to include audit metadata in the response.',
      examples: [null],
    }),
    includePropertyDefinitions: Type.Boolean({
      description: 'Indicates whether to include property definitions in the response.',
      examples: [null],
    }),
    inputs: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the identifiers of the object schemas to be read.',
      examples: [null],
    }),
  },
  { ref: 'ObjectSchemaBatchReadRequest', examples: [null] },
)

export type ObjectSchemaBatchReadRequest = Static<typeof ObjectSchemaBatchReadRequestSchema>

export const OptionInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the option.', examples: [null] }),
    ),
    displayOrder: Type.Integer({
      description:
        'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      examples: [null],
    }),
    hidden: Type.Boolean({
      description: "Hidden options won't be shown in HubSpot.",
      examples: [null],
    }),
    label: Type.String({
      description: 'A human-readable option label that will be shown in HubSpot.',
      examples: [null],
    }),
    value: Type.String({
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
      examples: [null],
    }),
  },
  { ref: 'OptionInput', examples: [null] },
)

export type OptionInput = Static<typeof OptionInputSchema>

export const ObjectTypePropertyCreateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the property that will be shown as help text in HubSpot.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
        examples: [null],
      }),
    ),
    externalOptionsReferenceType: Type.Optional(
      Type.String({
        description:
          'Specifies the reference type for external options associated with the property.',
        examples: [null],
      }),
    ),
    fieldType: Type.String({
      description: 'Controls how the property appears in HubSpot.',
      examples: [null],
    }),
    formField: Type.Optional(
      Type.Boolean({
        description: 'Whether the property can be used in a HubSpot form.',
        examples: [null],
      }),
    ),
    groupName: Type.Optional(
      Type.String({
        description: 'The name of the group this property belongs to.',
        examples: [null],
      }),
    ),
    hasUniqueValue: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({ description: "Hidden options won't be shown in HubSpot.", examples: [null] }),
    ),
    label: Type.String({
      description: 'A human-readable property label that will be shown in HubSpot.',
      examples: [null],
    }),
    name: Type.String({
      description:
        'The internal property name, which must be used when referencing the property from the API.',
      examples: [null],
    }),
    numberDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('duration'),
          Type.Literal('formatted'),
          Type.Literal('percentage'),
          Type.Literal('probability'),
          Type.Literal('unformatted'),
        ],
        {
          description: 'Controls how numeric properties are formatted in the HubSpot UI',
          examples: [null],
        },
      ),
    ),
    optionSortStrategy: Type.Optional(
      Type.Union([Type.Literal('ALPHABETICAL'), Type.Literal('DISPLAY_ORDER')], {
        description: 'Controls how the property options will be sorted in the HubSpot UI.',
        examples: [null],
      }),
    ),
    options: Type.Optional(
      Type.Array(OptionInputSchema, {
        description:
          'A list of available options for the property. This field is only required for enumerated properties.',
        examples: [null],
      }),
    ),
    referencedObjectType: Type.Optional(
      Type.String({
        description:
          'Defines the options this property will return, e.g. OWNER would return name of users on the portal.',
        examples: [null],
      }),
    ),
    searchableInGlobalSearch: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to search for information entered to this field (limited to 3 properties)',
        examples: [null],
      }),
    ),
    showCurrencySymbol: Type.Optional(
      Type.Boolean({
        description: 'Whether the property will display the currency symbol in the HubSpot UI.',
        examples: [null],
      }),
    ),
    textDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('domain_name'),
          Type.Literal('email'),
          Type.Literal('ip_address'),
          Type.Literal('multi_line'),
          Type.Literal('phone_number'),
          Type.Literal('physical_address'),
          Type.Literal('postal_code'),
          Type.Literal('unformatted_single_line'),
        ],
        {
          description: 'Controls how text properties are formatted in the HubSpot UI',
          examples: [null],
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('bool'),
        Type.Literal('date'),
        Type.Literal('datetime'),
        Type.Literal('enumeration'),
        Type.Literal('number'),
        Type.Literal('phone_number'),
        Type.Literal('string'),
      ],
      { description: 'The data type of the property.', examples: [null] },
    ),
  },
  { ref: 'ObjectTypePropertyCreate', examples: [null] },
)

export type ObjectTypePropertyCreate = Static<typeof ObjectTypePropertyCreateSchema>

export const ObjectSchemaEggSchema = Type.Object(
  {
    allowsSensitiveProperties: Type.Boolean({
      description:
        'Determines if the object type can include properties that are marked as sensitive.',
      examples: [null],
    }),
    associatedObjects: Type.Array(Type.String({ examples: [null] }), {
      description: 'Associations defined for this object type.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({ description: 'A brief explanation of the object type.', examples: [null] }),
    ),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: Type.String({
      description: 'A unique name for this object. For internal use only.',
      examples: [null],
    }),
    primaryDisplayProperty: Type.Optional(
      Type.String({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    ),
    properties: Type.Array(ObjectTypePropertyCreateSchema, {
      description: 'Properties defined for this object type.',
      examples: [null],
    }),
    requiredProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      examples: [null],
    }),
    searchableProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      examples: [null],
    }),
    secondaryDisplayProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      examples: [null],
    }),
    shouldCreateSameObjectAssociation: Type.Boolean({
      description:
        'A boolean indicating whether associations should be created between objects of the same type.',
      examples: [null],
    }),
  },
  { ref: 'ObjectSchemaEgg', examples: [null] },
)

export type ObjectSchemaEgg = Static<typeof ObjectSchemaEggSchema>

export const ObjectTypeDefinitionSchema = Type.Object(
  {
    allowsSensitiveProperties: Type.Boolean({
      description:
        'Indicates whether the object type allows properties that contain sensitive data.',
      examples: [null],
    }),
    archived: Type.Boolean({
      description: 'Indicates whether the object type is archived.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the object type was created.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the object type.', examples: [null] }),
    ),
    fullyQualifiedName: Type.String({
      description: 'An assigned unique ID for the object, including portal ID and object name.',
      examples: [null],
    }),
    id: Type.String({
      description: 'A unique ID for this object type. Will be defined as {meta-type}-{unique ID}.',
      examples: [null],
    }),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: Type.String({
      description: 'A unique name for this object. For internal use only.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'A unique identifier for the object type.',
      examples: [null],
    }),
    portalId: Type.Optional(
      Type.Integer({
        description: 'The ID of the account that this object type is specific to.',
        examples: [null],
      }),
    ),
    primaryDisplayProperty: Type.Optional(
      Type.String({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    ),
    requiredProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      examples: [null],
    }),
    searchableProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      examples: [null],
    }),
    secondaryDisplayProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the object type was last updated.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ObjectTypeDefinition', examples: [null] },
)

export type ObjectTypeDefinition = Static<typeof ObjectTypeDefinitionSchema>

export const ObjectTypeDefinitionPatchSchema = Type.Object(
  {
    allowsSensitiveProperties: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the object type can include properties that are marked as sensitive.',
        examples: [null],
      }),
    ),
    clearDescription: Type.Boolean({
      description: 'Indicates whether the description of the object type should be cleared.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({ description: 'A brief explanation of the object type.', examples: [null] }),
    ),
    labels: Type.Optional(ObjectTypeDefinitionLabelsSchema),
    primaryDisplayProperty: Type.Optional(
      Type.String({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    ),
    requiredProperties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'The names of properties that should be **required** when creating an object of this type.',
        examples: [null],
      }),
    ),
    restorable: Type.Optional(
      Type.Boolean({
        description: 'Specifies if the object type can be restored after being deleted.',
        examples: [null],
      }),
    ),
    searchableProperties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        examples: [null],
      }),
    ),
    secondaryDisplayProperties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ObjectTypeDefinitionPatch', examples: [null] },
)

export type ObjectTypeDefinitionPatch = Static<typeof ObjectTypeDefinitionPatchSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.schemas.custom.read': '',
        'crm.schemas.custom.write': '',
        oauth: '',
      },
    },
  },
  'x-hubspot-app-availability': {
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
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
