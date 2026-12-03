import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociationDefinitionSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the association was defined.'),
  fromObjectTypeId: type('string').describe('ID of the primary object type to link from.'),
  id: type('string').describe('A unique ID for this association.'),
  'name?': type('string').describe('A unique name for this association.'),
  toObjectTypeId: type('string').describe('ID of the target object type ID to link to.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the association was last updated.'),
}).describe('The definition of an association')

export type AssociationDefinition = typeof AssociationDefinitionSchema.infer

export const AssociationDefinitionEggSchema = type({
  fromObjectTypeId: type('string').describe('ID of the primary object type to link from.'),
  'name?': type('string').describe('A unique name for this association.'),
  toObjectTypeId: type('string').describe('ID of the target object type ID to link to.'),
})

export type AssociationDefinitionEgg = typeof AssociationDefinitionEggSchema.infer

export const ObjectTypeDefinitionLabelsSchema = type({
  'plural?': type('string').describe(
    'The word for multiple objects. (There’s no way to change this later.)',
  ),
  'singular?': type('string').describe(
    'The word for one object. (There’s no way to change this later.)',
  ),
})

export type ObjectTypeDefinitionLabels = typeof ObjectTypeDefinitionLabelsSchema.infer

export const PropertyModificationMetadataSchema = type({
  archivable: type('boolean').describe('Indicates whether the property can be archived.'),
  readOnlyDefinition: type('boolean').describe(
    "Indicates whether the property's definition is read-only.",
  ),
  'readOnlyOptions?': type('boolean').describe(
    "Indicates whether the property's options are read-only.",
  ),
  readOnlyValue: type('boolean').describe("Indicates whether the property's value is read-only."),
})

export type PropertyModificationMetadata = typeof PropertyModificationMetadataSchema.infer

export const OptionSchema = type({
  'description?': type('string').describe('A description of the option.'),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
  ),
  hidden: type('boolean').describe('Hidden options will not be displayed in HubSpot.'),
  label: type('string').describe('A human-readable option label that will be shown in HubSpot.'),
  value: type('string').describe(
    'The internal value of the option, which must be used when setting the property value through the API.',
  ),
}).describe('A HubSpot property option')

export type Option = typeof OptionSchema.infer

export const PropertySchema = type({
  'archived?': type('boolean').describe('Whether or not the property is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the property was archived.'),
  'calculated?': type('boolean').describe(
    'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
  ),
  'calculationFormula?': type('string').describe(
    'The formula used to calculate the value of this property, if it is a calculated property.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the property was created'),
  'createdUserId?': type('string').describe(
    'The internal ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
  ),
  'currencyPropertyName?': type('string').describe(
    'The name of the property that defines the currency for this property, if applicable.',
  ),
  'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
    "The sensitivity level of the data stored in this property, such as 'sensitive' or 'highly_sensitive'.",
  ),
  'dateDisplayHint?': type(
    "'absolute' | 'absolute_with_relative' | 'time_since' | 'time_until'",
  ).describe(
    "Controls how date properties are displayed in the HubSpot UI, with options such as 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
  ),
  description: type('string').describe(
    'A description of the property that will be shown as help text in HubSpot.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
  ),
  'externalOptions?': type('boolean').describe(
    'For default properties, true indicates that the options are stored externally to the property settings.',
  ),
  fieldType: type('string').describe('Controls how the property appears in HubSpot.'),
  'formField?': type('boolean').describe(
    'Whether or not the property can be used in a HubSpot form.',
  ),
  groupName: type('string').describe('The name of the property group the property belongs to.'),
  'hasUniqueValue?': type('boolean').describe(
    "Whether or not the property's value must be unique. Once set, this can't be changed.",
  ),
  'hidden?': type('boolean').describe("Hidden options won't be shown in HubSpot."),
  'hubspotDefined?': type('boolean').describe(
    'This will be true for default object properties built into HubSpot.',
  ),
  label: type('string').describe('A human-readable property label that will be shown in HubSpot.'),
  'modificationMetadata?': PropertyModificationMetadataSchema,
  name: type('string').describe(
    'The internal property name, which must be used when referencing the property via the API.',
  ),
  'numberDisplayHint?': type(
    "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
  ).describe(
    "A hint for how number values should be displayed, with options like 'formatted' or 'currency'.",
  ),
  options: type(OptionSchema)
    .array()
    .describe(
      'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
    ),
  'referencedObjectType?': type('string').describe(
    "If this property is related to other object(s), they'll be listed here.",
  ),
  'sensitiveDataCategories?': type('string[]').describe(
    'An array of categories that describe the types of sensitive data contained in this property.',
  ),
  'showCurrencySymbol?': type('boolean').describe(
    'Whether the property will display the currency symbol set in the account settings.',
  ),
  'textDisplayHint?': type(
    "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
  ).describe(
    "A hint for how text values should be displayed, with options like 'email' or 'phone_number'.",
  ),
  type: type('string').describe('The property data type.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the object type was last updated.'),
  'updatedUserId?': type('string').describe(
    'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
  ),
}).describe('A HubSpot property')

export type Property = typeof PropertySchema.infer

export const ObjectSchemaSchema = type({
  allowsSensitiveProperties: type('boolean').describe(
    'A boolean indicating whether the object schema allows sensitive properties.',
  ),
  archived: type('boolean').describe('A boolean indicating whether the object schema is archived.'),
  associations: type(AssociationDefinitionSchema)
    .array()
    .describe('Associations defined for a given object type.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the object schema was created.'),
  'createdByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who created the object schema.',
  ),
  'description?': type('string').describe('A string providing a description of the object schema.'),
  fullyQualifiedName: type('string').describe(
    'An assigned unique ID for the object, including portal ID and object name.',
  ),
  id: type('string').describe(
    "A unique ID for this schema's object type. Will be defined as {meta-type}-{unique ID}.",
  ),
  labels: ObjectTypeDefinitionLabelsSchema,
  name: type('string').describe("A unique name for the schema's object type."),
  objectTypeId: type('string').describe('A string representing the type ID of the object.'),
  'primaryDisplayProperty?': type('string').describe(
    'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
  ),
  properties: type(PropertySchema).array().describe('Properties defined for this object type.'),
  requiredProperties: type('string[]').describe(
    'The names of properties that should be **required** when creating an object of this type.',
  ),
  searchableProperties: type('string[]').describe(
    "Names of properties that will be indexed for this object type in by HubSpot's product search.",
  ),
  secondaryDisplayProperties: type('string[]').describe(
    'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the object schema was last updated.'),
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who last updated the object schema.',
  ),
})

export type ObjectSchema = typeof ObjectSchemaSchema.infer

export const CollectionResponseObjectSchemaNoPagingSchema = type({
  results: type(ObjectSchemaSchema)
    .array()
    .describe(
      'An array of object schemas, each represented by an ObjectSchema. This property contains the list of schemas returned by the API call.',
    ),
})

export type CollectionResponseObjectSchemaNoPaging =
  typeof CollectionResponseObjectSchemaNoPagingSchema.infer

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
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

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
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const ObjectSchemaBatchReadRequestSchema = type({
  includeAssociationDefinitions: type('boolean').describe(
    'Indicates whether to include association definitions in the response.',
  ),
  includeAuditMetadata: type('boolean').describe(
    'Indicates whether to include audit metadata in the response.',
  ),
  includePropertyDefinitions: type('boolean').describe(
    'Indicates whether to include property definitions in the response.',
  ),
  inputs: type('string[]').describe(
    'An array of strings representing the identifiers of the object schemas to be read.',
  ),
})

export type ObjectSchemaBatchReadRequest = typeof ObjectSchemaBatchReadRequestSchema.infer

export const OptionInputSchema = type({
  'description?': type('string').describe('A description of the option.'),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
  ),
  hidden: type('boolean').describe("Hidden options won't be shown in HubSpot."),
  label: type('string').describe('A human-readable option label that will be shown in HubSpot.'),
  value: type('string').describe(
    'The internal value of the option, which must be used when setting the property value through the API.',
  ),
})

export type OptionInput = typeof OptionInputSchema.infer

export const ObjectTypePropertyCreateSchema = type({
  'description?': type('string').describe(
    'A description of the property that will be shown as help text in HubSpot.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
  ),
  'externalOptionsReferenceType?': type('string').describe(
    'Specifies the reference type for external options associated with the property.',
  ),
  fieldType: type('string').describe('Controls how the property appears in HubSpot.'),
  'formField?': type('boolean').describe('Whether the property can be used in a HubSpot form.'),
  'groupName?': type('string').describe('The name of the group this property belongs to.'),
  'hasUniqueValue?': type('boolean').describe(
    "Whether or not the property's value must be unique. Once set, this can't be changed.",
  ),
  'hidden?': type('boolean').describe("Hidden options won't be shown in HubSpot."),
  label: type('string').describe('A human-readable property label that will be shown in HubSpot.'),
  name: type('string').describe(
    'The internal property name, which must be used when referencing the property from the API.',
  ),
  'numberDisplayHint?': type(
    "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
  ).describe('Controls how numeric properties are formatted in the HubSpot UI'),
  'optionSortStrategy?': type("'ALPHABETICAL' | 'DISPLAY_ORDER'").describe(
    'Controls how the property options will be sorted in the HubSpot UI.',
  ),
  'options?': type(OptionInputSchema)
    .array()
    .describe(
      'A list of available options for the property. This field is only required for enumerated properties.',
    ),
  'referencedObjectType?': type('string').describe(
    'Defines the options this property will return, e.g. OWNER would return name of users on the portal.',
  ),
  'searchableInGlobalSearch?': type('boolean').describe(
    'Allow users to search for information entered to this field (limited to 3 properties)',
  ),
  'showCurrencySymbol?': type('boolean').describe(
    'Whether the property will display the currency symbol in the HubSpot UI.',
  ),
  'textDisplayHint?': type(
    "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
  ).describe('Controls how text properties are formatted in the HubSpot UI'),
  type: type(
    "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
  ).describe('The data type of the property.'),
})

export type ObjectTypePropertyCreate = typeof ObjectTypePropertyCreateSchema.infer

export const ObjectSchemaEggSchema = type({
  allowsSensitiveProperties: type('boolean').describe(
    'Determines if the object type can include properties that are marked as sensitive.',
  ),
  associatedObjects: type('string[]').describe('Associations defined for this object type.'),
  'description?': type('string').describe('A brief explanation of the object type.'),
  labels: ObjectTypeDefinitionLabelsSchema,
  name: type('string').describe('A unique name for this object. For internal use only.'),
  'primaryDisplayProperty?': type('string').describe(
    'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
  ),
  properties: type(ObjectTypePropertyCreateSchema)
    .array()
    .describe('Properties defined for this object type.'),
  requiredProperties: type('string[]').describe(
    'The names of properties that should be **required** when creating an object of this type.',
  ),
  searchableProperties: type('string[]').describe(
    "Names of properties that will be indexed for this object type in by HubSpot's product search.",
  ),
  secondaryDisplayProperties: type('string[]').describe(
    'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
  ),
  shouldCreateSameObjectAssociation: type('boolean').describe(
    'A boolean indicating whether associations should be created between objects of the same type.',
  ),
})

export type ObjectSchemaEgg = typeof ObjectSchemaEggSchema.infer

export const ObjectTypeDefinitionSchema = type({
  allowsSensitiveProperties: type('boolean').describe(
    'Indicates whether the object type allows properties that contain sensitive data.',
  ),
  archived: type('boolean').describe('Indicates whether the object type is archived.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the object type was created.'),
  'description?': type('string').describe('A description of the object type.'),
  fullyQualifiedName: type('string').describe(
    'An assigned unique ID for the object, including portal ID and object name.',
  ),
  id: type('string').describe(
    'A unique ID for this object type. Will be defined as {meta-type}-{unique ID}.',
  ),
  labels: ObjectTypeDefinitionLabelsSchema,
  name: type('string').describe('A unique name for this object. For internal use only.'),
  objectTypeId: type('string').describe('A unique identifier for the object type.'),
  'portalId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the account that this object type is specific to.',
  ),
  'primaryDisplayProperty?': type('string').describe(
    'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
  ),
  requiredProperties: type('string[]').describe(
    'The names of properties that should be **required** when creating an object of this type.',
  ),
  searchableProperties: type('string[]').describe(
    "Names of properties that will be indexed for this object type in by HubSpot's product search.",
  ),
  secondaryDisplayProperties: type('string[]').describe(
    'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the object type was last updated.'),
})

export type ObjectTypeDefinition = typeof ObjectTypeDefinitionSchema.infer

export const ObjectTypeDefinitionPatchSchema = type({
  'allowsSensitiveProperties?': type('boolean').describe(
    'Determines if the object type can include properties that are marked as sensitive.',
  ),
  clearDescription: type('boolean').describe(
    'Indicates whether the description of the object type should be cleared.',
  ),
  'description?': type('string').describe('A brief explanation of the object type.'),
  'labels?': ObjectTypeDefinitionLabelsSchema,
  'primaryDisplayProperty?': type('string').describe(
    'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
  ),
  'requiredProperties?': type('string[]').describe(
    'The names of properties that should be **required** when creating an object of this type.',
  ),
  'restorable?': type('boolean').describe(
    'Specifies if the object type can be restored after being deleted.',
  ),
  'searchableProperties?': type('string[]').describe(
    "Names of properties that will be indexed for this object type in by HubSpot's product search.",
  ),
  'secondaryDisplayProperties?': type('string[]').describe(
    'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
  ),
})

export type ObjectTypeDefinitionPatch = typeof ObjectTypeDefinitionPatchSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmObjectSchemas202609SchemasHandler = defineHandler({
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAssociationDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeAuditMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includePropertyDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseObjectSchemaNoPagingSchema['~standard'] },
})

export const postCrmObjectSchemas202609SchemasHandler = defineHandler({
  json: { '~standard': ObjectSchemaEggSchema['~standard'] },
  response: { '~standard': ObjectSchemaSchema['~standard'] },
})

export const postCrmObjectSchemas202609SchemasBatchReadHandler = defineHandler({
  json: { '~standard': ObjectSchemaBatchReadRequestSchema['~standard'] },
  response: { '~standard': CollectionResponseObjectSchemaNoPagingSchema['~standard'] },
})

export const getCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeAssociationDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeAuditMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includePropertyDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ObjectSchemaSchema['~standard'] },
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': ObjectTypeDefinitionPatchSchema['~standard'] },
  response: { '~standard': ObjectTypeDefinitionSchema['~standard'] },
})

export const postCrmObjectSchemas202609SchemasObjectTypeAssociationsHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': AssociationDefinitionEggSchema['~standard'] },
  response: { '~standard': AssociationDefinitionSchema['~standard'] },
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierHandler =
  defineHandler({
    param: {
      '~standard': type({ associationIdentifier: 'string', objectType: 'string' })['~standard'],
    },
  })
