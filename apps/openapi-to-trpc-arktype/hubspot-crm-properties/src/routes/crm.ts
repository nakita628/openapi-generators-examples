import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponsePropertySchema,
  CollectionResponsePropertyGroupNoPagingSchema,
  CollectionResponsePropertyNoPagingSchema,
  OptionInputSchema,
  PropertyCreateSchema,
  PropertyGroupSchema,
  PropertyNameSchema,
  PropertySchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmProperties202609ObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        'archived?': 'boolean',
        'dataSensitivity?': "'highly_sensitive' | 'non_sensitive' | 'sensitive'",
        'locale?': 'string',
        'properties?': 'string',
      }),
    )
    .output(CollectionResponsePropertyNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        'calculationFormula?': type('string').describe(
          'Represents a formula that is used to compute a calculated property.',
        ),
        'currencyPropertyName?': type('string').describe(
          'A string representing the name of the currency property.',
        ),
        'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
          'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
        ),
        'description?': type('string').describe(
          'A description of the property that will be shown as help text in HubSpot.',
        ),
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
        ),
        'externalOptions?': type('boolean').describe(
          "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
        ),
        fieldType: type(
          "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
        ).describe('Controls how the property appears in HubSpot.'),
        'formField?': type('boolean').describe(
          'Whether or not the property can be used in a HubSpot form.',
        ),
        groupName: type('string').describe(
          'The name of the property group the property belongs to.',
        ),
        'hasUniqueValue?': type('boolean').describe(
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        ),
        'hidden?': type('boolean').describe(
          "If true, the property won't be visible and can't be used in HubSpot.",
        ),
        label: type('string').describe(
          'A human-readable property label that will be shown in HubSpot.',
        ),
        name: type('string').describe(
          'The internal property name, which must be used when referencing the property via the API.',
        ),
        'numberDisplayHint?': type(
          "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
        ).describe(
          "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
        ),
        'options?': type(OptionInputSchema)
          .array()
          .describe(
            'A list of valid options for the property. This field is required for enumerated properties.',
          ),
        'referencedObjectType?': type('string').describe(
          "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
        ),
        'showCurrencySymbol?': type('boolean').describe(
          'A boolean indicating whether to show the currency symbol for currency fields.',
        ),
        'textDisplayHint?': type(
          "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
        ).describe(
          "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
        ),
        type: type(
          "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
        ).describe('The data type of the property.'),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchArchive: t.procedure
    .input(
      type({
        objectType: 'string',
        inputs: type(PropertyNameSchema)
          .array()
          .describe(
            'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchCreate: t.procedure
    .input(
      type({
        objectType: 'string',
        inputs: type(PropertyCreateSchema)
          .array()
          .describe(
            'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
          ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchRead: t.procedure
    .input(
      type({
        objectType: 'string',
        'locale?': 'string',
        archived: type('boolean').describe('Specifies whether the property is archived.'),
        dataSensitivity: type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
          "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
        ),
        inputs: type(PropertyNameSchema)
          .array()
          .describe(
            'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
          ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroups: t.procedure
    .input(type({ objectType: 'string', 'locale?': 'string' }))
    .output(CollectionResponsePropertyGroupNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      type({
        objectType: 'string',
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        ),
        label: type('string').describe('A human-readable label that will be shown in HubSpot.'),
        name: type('string').describe(
          'The internal property group name, which must be used when referencing the property group via the API.',
        ),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(type({ groupName: 'string', objectType: 'string', 'locale?': 'string' }))
    .output(PropertyGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(type({ groupName: 'string', objectType: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      type({
        groupName: 'string',
        objectType: 'string',
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        ),
        'label?': type('string').describe('A human-readable label that will be shown in HubSpot.'),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      type({
        objectType: 'string',
        propertyName: 'string',
        'archived?': 'boolean',
        'dataSensitivity?': "'highly_sensitive' | 'non_sensitive' | 'sensitive'",
        'locale?': 'string',
        'properties?': 'string',
      }),
    )
    .output(PropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(type({ objectType: 'string', propertyName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      type({
        objectType: 'string',
        propertyName: 'string',
        'calculationFormula?': type('string').describe(
          'Represents a formula that is used to compute a calculated property.',
        ),
        'currencyPropertyName?': type('string').describe(
          'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
        ),
        'description?': type('string').describe(
          'A description of the property that will be shown as help text in HubSpot.',
        ),
        'displayOrder?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
        ),
        'fieldType?': type(
          "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
        ).describe('Controls how the property appears in HubSpot.'),
        'formField?': type('boolean').describe(
          'Whether or not the property can be used in a HubSpot form.',
        ),
        'groupName?': type('string').describe(
          'The name of the property group the property belongs to.',
        ),
        'hidden?': type('boolean').describe(
          "If true, the property won't be visible and can't be used in HubSpot.",
        ),
        'label?': type('string').describe(
          'A human-readable property label that will be shown in HubSpot.',
        ),
        'numberDisplayHint?': type(
          "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
        ).describe(
          "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
        ),
        'options?': type(OptionInputSchema)
          .array()
          .describe('A list of valid options for the property.'),
        'showCurrencySymbol?': type('boolean').describe(
          'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
        ),
        'textDisplayHint?': type(
          "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
        ).describe(
          "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        ),
        'type?': type(
          "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
        ).describe('The data type of the property.'),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
