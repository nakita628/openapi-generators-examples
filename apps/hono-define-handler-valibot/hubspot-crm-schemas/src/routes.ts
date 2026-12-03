import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociationDefinitionSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the association was defined.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    fromObjectTypeId: v.pipe(
      v.string(),
      v.description('ID of the primary object type to link from.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('A unique ID for this association.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique name for this association.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    toObjectTypeId: v.pipe(
      v.string(),
      v.description('ID of the target object type ID to link to.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the association was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('The definition of an association'),
  v.metadata({ examples: [null] }),
)

export type AssociationDefinition = v.InferOutput<typeof AssociationDefinitionSchema>

export const AssociationDefinitionEggSchema = v.pipe(
  v.object({
    fromObjectTypeId: v.pipe(
      v.string(),
      v.description('ID of the primary object type to link from.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique name for this association.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    toObjectTypeId: v.pipe(
      v.string(),
      v.description('ID of the target object type ID to link to.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AssociationDefinitionEgg = v.InferOutput<typeof AssociationDefinitionEggSchema>

export const ObjectTypeDefinitionLabelsSchema = v.pipe(
  v.partial(
    v.object({
      plural: v.pipe(
        v.string(),
        v.description('The word for multiple objects. (There’s no way to change this later.)'),
        v.metadata({ examples: [null] }),
      ),
      singular: v.pipe(
        v.string(),
        v.description('The word for one object. (There’s no way to change this later.)'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ObjectTypeDefinitionLabels = v.InferOutput<typeof ObjectTypeDefinitionLabelsSchema>

export const PropertyModificationMetadataSchema = v.pipe(
  v.object({
    archivable: v.pipe(
      v.boolean(),
      v.description('Indicates whether the property can be archived.'),
      v.metadata({ examples: [null] }),
    ),
    readOnlyDefinition: v.pipe(
      v.boolean(),
      v.description("Indicates whether the property's definition is read-only."),
      v.metadata({ examples: [null] }),
    ),
    readOnlyOptions: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Indicates whether the property's options are read-only."),
        v.metadata({ examples: [null] }),
      ),
    ),
    readOnlyValue: v.pipe(
      v.boolean(),
      v.description("Indicates whether the property's value is read-only."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PropertyModificationMetadata = v.InferOutput<typeof PropertyModificationMetadataSchema>

export const OptionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description('Hidden options will not be displayed in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable option label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The internal value of the option, which must be used when setting the property value through the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('A HubSpot property option'),
  v.metadata({ examples: [null] }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const PropertySchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the property is archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the property was archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    calculated: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    calculationFormula: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The formula used to calculate the value of this property, if it is a calculated property.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the property was created'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdUserId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The internal ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    currencyPropertyName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the property that defines the currency for this property, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    dataSensitivity: v.optional(
      v.pipe(
        v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
        v.description(
          "The sensitivity level of the data stored in this property, such as 'sensitive' or 'highly_sensitive'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    dateDisplayHint: v.optional(
      v.pipe(
        v.picklist(['absolute', 'absolute_with_relative', 'time_since', 'time_until']),
        v.description(
          "Controls how date properties are displayed in the HubSpot UI, with options such as 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('A description of the property that will be shown as help text in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalOptions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For default properties, true indicates that the options are stored externally to the property settings.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    fieldType: v.pipe(
      v.string(),
      v.description('Controls how the property appears in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    formField: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the property can be used in a HubSpot form.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    groupName: v.pipe(
      v.string(),
      v.description('The name of the property group the property belongs to.'),
      v.metadata({ examples: [null] }),
    ),
    hasUniqueValue: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Hidden options won't be shown in HubSpot."),
        v.metadata({ examples: [false] }),
      ),
    ),
    hubspotDefined: v.optional(
      v.pipe(
        v.boolean(),
        v.description('This will be true for default object properties built into HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable property label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    modificationMetadata: v.optional(PropertyModificationMetadataSchema),
    name: v.pipe(
      v.string(),
      v.description(
        'The internal property name, which must be used when referencing the property via the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
    numberDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'currency',
          'duration',
          'formatted',
          'percentage',
          'probability',
          'unformatted',
        ]),
        v.description(
          "A hint for how number values should be displayed, with options like 'formatted' or 'currency'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    options: v.pipe(
      v.array(OptionSchema),
      v.description(
        'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
      ),
      v.metadata({ examples: [null] }),
    ),
    referencedObjectType: v.optional(
      v.pipe(
        v.string(),
        v.description("If this property is related to other object(s), they'll be listed here."),
        v.metadata({ examples: [null] }),
      ),
    ),
    sensitiveDataCategories: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of categories that describe the types of sensitive data contained in this property.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    showCurrencySymbol: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the property will display the currency symbol set in the account settings.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    textDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ]),
        v.description(
          "A hint for how text values should be displayed, with options like 'email' or 'phone_number'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The property data type.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the object type was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedUserId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('A HubSpot property'),
  v.metadata({ examples: [null] }),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const ObjectSchemaSchema = v.pipe(
  v.object({
    allowsSensitiveProperties: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the object schema allows sensitive properties.'),
      v.metadata({ examples: [null] }),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the object schema is archived.'),
      v.metadata({ examples: [null] }),
    ),
    associations: v.pipe(
      v.array(AssociationDefinitionSchema),
      v.description('Associations defined for a given object type.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the object schema was created.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the ID of the user who created the object schema.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing a description of the object schema.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    fullyQualifiedName: v.pipe(
      v.string(),
      v.description('An assigned unique ID for the object, including portal ID and object name.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "A unique ID for this schema's object type. Will be defined as {meta-type}-{unique ID}.",
      ),
      v.metadata({ examples: [null] }),
    ),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: v.pipe(
      v.string(),
      v.description("A unique name for the schema's object type."),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('A string representing the type ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    primaryDisplayProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.array(PropertySchema),
      v.description('Properties defined for this object type.'),
      v.metadata({ examples: [null] }),
    ),
    requiredProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The names of properties that should be **required** when creating an object of this type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    searchableProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      ),
      v.metadata({ examples: [null] }),
    ),
    secondaryDisplayProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the object schema was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the ID of the user who last updated the object schema.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectSchema = v.InferOutput<typeof ObjectSchemaSchema>

export const CollectionResponseObjectSchemaNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(ObjectSchemaSchema),
      v.description(
        'An array of object schemas, each represented by an ObjectSchema. This property contains the list of schemas returned by the API call.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseObjectSchemaNoPaging = v.InferOutput<
  typeof CollectionResponseObjectSchemaNoPagingSchema
>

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
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ObjectSchemaBatchReadRequestSchema = v.pipe(
  v.object({
    includeAssociationDefinitions: v.pipe(
      v.boolean(),
      v.description('Indicates whether to include association definitions in the response.'),
      v.metadata({ examples: [null] }),
    ),
    includeAuditMetadata: v.pipe(
      v.boolean(),
      v.description('Indicates whether to include audit metadata in the response.'),
      v.metadata({ examples: [null] }),
    ),
    includePropertyDefinitions: v.pipe(
      v.boolean(),
      v.description('Indicates whether to include property definitions in the response.'),
      v.metadata({ examples: [null] }),
    ),
    inputs: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the identifiers of the object schemas to be read.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectSchemaBatchReadRequest = v.InferOutput<typeof ObjectSchemaBatchReadRequestSchema>

export const OptionInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description("Hidden options won't be shown in HubSpot."),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable option label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The internal value of the option, which must be used when setting the property value through the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type OptionInput = v.InferOutput<typeof OptionInputSchema>

export const ObjectTypePropertyCreateSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the property that will be shown as help text in HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalOptionsReferenceType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the reference type for external options associated with the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    fieldType: v.pipe(
      v.string(),
      v.description('Controls how the property appears in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    formField: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the property can be used in a HubSpot form.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    groupName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the group this property belongs to.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    hasUniqueValue: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Hidden options won't be shown in HubSpot."),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable property label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The internal property name, which must be used when referencing the property from the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
    numberDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'currency',
          'duration',
          'formatted',
          'percentage',
          'probability',
          'unformatted',
        ]),
        v.description('Controls how numeric properties are formatted in the HubSpot UI'),
        v.metadata({ examples: [null] }),
      ),
    ),
    optionSortStrategy: v.optional(
      v.pipe(
        v.picklist(['ALPHABETICAL', 'DISPLAY_ORDER']),
        v.description('Controls how the property options will be sorted in the HubSpot UI.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(OptionInputSchema),
        v.description(
          'A list of available options for the property. This field is only required for enumerated properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    referencedObjectType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Defines the options this property will return, e.g. OWNER would return name of users on the portal.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    searchableInGlobalSearch: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Allow users to search for information entered to this field (limited to 3 properties)',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    showCurrencySymbol: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the property will display the currency symbol in the HubSpot UI.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    textDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ]),
        v.description('Controls how text properties are formatted in the HubSpot UI'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string']),
      v.description('The data type of the property.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectTypePropertyCreate = v.InferOutput<typeof ObjectTypePropertyCreateSchema>

export const ObjectSchemaEggSchema = v.pipe(
  v.object({
    allowsSensitiveProperties: v.pipe(
      v.boolean(),
      v.description(
        'Determines if the object type can include properties that are marked as sensitive.',
      ),
      v.metadata({ examples: [null] }),
    ),
    associatedObjects: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Associations defined for this object type.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A brief explanation of the object type.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: v.pipe(
      v.string(),
      v.description('A unique name for this object. For internal use only.'),
      v.metadata({ examples: [null] }),
    ),
    primaryDisplayProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.array(ObjectTypePropertyCreateSchema),
      v.description('Properties defined for this object type.'),
      v.metadata({ examples: [null] }),
    ),
    requiredProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The names of properties that should be **required** when creating an object of this type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    searchableProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      ),
      v.metadata({ examples: [null] }),
    ),
    secondaryDisplayProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    shouldCreateSameObjectAssociation: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether associations should be created between objects of the same type.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectSchemaEgg = v.InferOutput<typeof ObjectSchemaEggSchema>

export const ObjectTypeDefinitionSchema = v.pipe(
  v.object({
    allowsSensitiveProperties: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the object type allows properties that contain sensitive data.',
      ),
      v.metadata({ examples: [null] }),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('Indicates whether the object type is archived.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the object type was created.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the object type.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    fullyQualifiedName: v.pipe(
      v.string(),
      v.description('An assigned unique ID for the object, including portal ID and object name.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'A unique ID for this object type. Will be defined as {meta-type}-{unique ID}.',
      ),
      v.metadata({ examples: [null] }),
    ),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: v.pipe(
      v.string(),
      v.description('A unique name for this object. For internal use only.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('A unique identifier for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the account that this object type is specific to.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    primaryDisplayProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requiredProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The names of properties that should be **required** when creating an object of this type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    searchableProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      ),
      v.metadata({ examples: [null] }),
    ),
    secondaryDisplayProperties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the object type was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectTypeDefinition = v.InferOutput<typeof ObjectTypeDefinitionSchema>

export const ObjectTypeDefinitionPatchSchema = v.pipe(
  v.object({
    allowsSensitiveProperties: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines if the object type can include properties that are marked as sensitive.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    clearDescription: v.pipe(
      v.boolean(),
      v.description('Indicates whether the description of the object type should be cleared.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A brief explanation of the object type.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    labels: v.optional(ObjectTypeDefinitionLabelsSchema),
    primaryDisplayProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requiredProperties: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'The names of properties that should be **required** when creating an object of this type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    restorable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Specifies if the object type can be restored after being deleted.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    searchableProperties: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    secondaryDisplayProperties: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectTypeDefinitionPatch = v.InferOutput<typeof ObjectTypeDefinitionPatchSchema>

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
    includeAssociationDefinitions: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [null] }),
    ),
    includeAuditMetadata: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [null] }),
    ),
    includePropertyDefinitions: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: CollectionResponseObjectSchemaNoPagingSchema,
})

export const postCrmObjectSchemas202609SchemasHandler = defineHandler({
  json: ObjectSchemaEggSchema,
  response: ObjectSchemaSchema,
})

export const postCrmObjectSchemas202609SchemasBatchReadHandler = defineHandler({
  json: ObjectSchemaBatchReadRequestSchema,
  response: CollectionResponseObjectSchemaNoPagingSchema,
})

export const getCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({
    includeAssociationDefinitions: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [null] }),
    ),
    includeAuditMetadata: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [null] }),
    ),
    includePropertyDefinitions: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: ObjectSchemaSchema,
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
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
})

export const patchCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: ObjectTypeDefinitionPatchSchema,
  response: ObjectTypeDefinitionSchema,
})

export const postCrmObjectSchemas202609SchemasObjectTypeAssociationsHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: AssociationDefinitionEggSchema,
  response: AssociationDefinitionSchema,
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierHandler =
  defineHandler({
    param: v.object({
      associationIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })
