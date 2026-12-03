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

export const AssociationSpecWithLabelSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "The category of the association, which can be 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', or 'WORK'.",
        examples: [null],
      },
    ),
    fromObjectTypeId: Type.Optional(
      Type.String({
        description:
          'A string indicating the object type ID from which the association originates.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'A string representing the label for the association, which is optional.',
        examples: [null],
      }),
    ),
    toObjectTypeId: Type.Optional(
      Type.String({
        description: 'A string indicating the object type ID to which the association points.',
        examples: [null],
      }),
    ),
    typeId: Type.Integer({
      description: 'An integer representing the unique identifier for the type of association.',
      examples: [null],
    }),
  },
  {
    ref: 'AssociationSpecWithLabel',
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  },
)

export type AssociationSpecWithLabel = Static<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      },
    ),
    maxToObjectIds: Type.Integer({
      description:
        'The maximum number of target object IDs that can be associated with a single source object.',
      examples: [null],
    }),
    typeId: Type.Integer({
      description:
        'An integer used to uniquely identify a specific association type within its category.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionConfigurationCreateRequest', examples: [null] },
)

export type PublicAssociationDefinitionConfigurationCreateRequest = Static<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema, {
      description:
        'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationDefinitionConfigurationCreateRequest', examples: [null] },
)

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = Static<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      },
    ),
    maxToObjectIds: Type.Integer({
      description: 'Defines the maximum number of target object IDs that can be associated.',
      examples: [null],
    }),
    typeId: Type.Integer({
      description: 'A unique identifier for the association type.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionConfigurationUpdateRequest', examples: [null] },
)

export type PublicAssociationDefinitionConfigurationUpdateRequest = Static<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema, {
      description:
        'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationDefinitionConfigurationUpdateRequest', examples: [null] },
)

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = Static<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicAssociationSpecSchema = Type.Object(
  {
    category: Type.String({
      description:
        'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
      examples: [null],
    }),
    typeId: Type.Integer({
      description:
        'A unique integer identifier for the specific association type within its category.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationSpec', examples: [null] },
)

export type PublicAssociationSpec = Static<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationSpecSchema, {
      description:
        'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationSpec', examples: [null] },
)

export type BatchInputPublicAssociationSpec = Static<typeof BatchInputPublicAssociationSpecSchema>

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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string that categorizes the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, with each key mapping to an array of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier for this error.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string indicating the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific details about the error category.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'StandardError',
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
    examples: [null],
  },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation. Each error provides details about the issue.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional information about the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(Type.Object({}, { examples: [null] }), {
      description:
        'An array containing the results of the batch operation. Each result corresponds to an object processed in the batch.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponse', examples: [null] },
)

export type BatchResponse = Static<typeof BatchResponseSchema>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      },
    ),
    typeId: Type.Integer({
      description:
        'An integer value used to uniquely identify a specific association type within its Association Category.',
      examples: [null],
    }),
    userEnforcedMaxToObjectIds: Type.Optional(
      Type.Integer({
        description: 'The maximum number of object IDs that a user can enforce for associations.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicAssociationDefinitionConfigurationUpdateResult', examples: [null] },
)

export type PublicAssociationDefinitionConfigurationUpdateResult = Static<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch update operation was completed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'URLs linking to documentation or resources associated with the batch update operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch update operation was requested.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
      description:
        'An array of results from the batch update operation. Each item in the array is a PublicAssociationDefinitionConfigurationUpdateResult object.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch update operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch update operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicAssociationDefinitionConfigurationUpdateResult', examples: [null] },
)

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = Static<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  Type.Object(
    {
      completedAt: Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
      errors: Type.Optional(
        Type.Array(StandardErrorSchema, {
          description:
            'An array of errors encountered during the batch operation, each detailing a specific issue that occurred.',
          examples: [null],
        }),
      ),
      links: Type.Optional(
        Type.Record(Type.String(), Type.String({ examples: [null] }), {
          description:
            'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
          examples: [null],
        }),
      ),
      numErrors: Type.Optional(
        Type.Integer({
          description: 'The total number of errors encountered during the batch operation.',
          examples: [null],
        }),
      ),
      requestedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          examples: [null],
        }),
      ),
      results: Type.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
        description:
          'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
        examples: [null],
      }),
      startedAt: Type.String({
        format: 'date-time',
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
      status: Type.Union(
        [
          Type.Literal('CANCELED'),
          Type.Literal('COMPLETE'),
          Type.Literal('PENDING'),
          Type.Literal('PROCESSING'),
        ],
        {
          description:
            "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
          examples: [null],
        },
      ),
    },
    {
      ref: 'BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors',
      examples: [null],
    },
  )

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors = Static<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
>

export const PublicAssociationDefinitionUserConfigurationSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      },
    ),
    label: Type.Optional(
      Type.String({
        description:
          'A descriptor providing context about the relationship between associated records.',
        examples: [null],
      }),
    ),
    typeId: Type.Integer({
      description: 'A unique integer identifier for the association type within its category.',
      examples: [null],
    }),
    userEnforcedMaxToObjectIds: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of target object IDs that a user can enforce in an association.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicAssociationDefinitionUserConfiguration', examples: [null] },
)

export type PublicAssociationDefinitionUserConfiguration = Static<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A collection of URLs linking to related documentation or resources associated with the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch operation was requested.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicAssociationDefinitionUserConfigurationSchema, {
      description:
        'An array of user configurations for public association definitions, representing the outcome of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicAssociationDefinitionUserConfiguration', examples: [null] },
)

export type BatchResponsePublicAssociationDefinitionUserConfiguration = Static<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  Type.Object(
    {
      completedAt: Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
      errors: Type.Optional(
        Type.Array(StandardErrorSchema, {
          description:
            'An array of errors encountered during the batch operation, each item detailing a specific error.',
          examples: [null],
        }),
      ),
      links: Type.Optional(
        Type.Record(Type.String(), Type.String({ examples: [null] }), {
          description:
            'An object containing key-value pairs where each key is a link name and each value is a URI string related to the operation.',
          examples: [null],
        }),
      ),
      numErrors: Type.Optional(
        Type.Integer({
          description: 'The number of errors encountered during the batch operation.',
          examples: [null],
        }),
      ),
      requestedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          examples: [null],
        }),
      ),
      results: Type.Array(PublicAssociationDefinitionUserConfigurationSchema, {
        description:
          'An array of results from the batch operation, each item representing a public association definition user configuration.',
        examples: [null],
      }),
      startedAt: Type.String({
        format: 'date-time',
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
      status: Type.Union(
        [
          Type.Literal('CANCELED'),
          Type.Literal('COMPLETE'),
          Type.Literal('PENDING'),
          Type.Literal('PROCESSING'),
        ],
        {
          description:
            "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
          examples: [null],
        },
      ),
    },
    {
      ref: 'BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors',
      examples: [null],
    },
  )

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors = Static<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
>

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = Type.Object(
  {
    results: Type.Array(AssociationSpecWithLabelSchema, {
      description:
        'An array of association specifications with labels, where each item defines a specific association type between two object types. Each specification includes details such as category, typeId, and labels.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseAssociationSpecWithLabelNoPaging', examples: [null] },
)

export type CollectionResponseAssociationSpecWithLabelNoPaging = Static<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  Type.Object(
    {
      results: Type.Array(PublicAssociationDefinitionUserConfigurationSchema, {
        description:
          'An array of PublicAssociationDefinitionUserConfiguration objects, each representing a user configuration for an association definition.',
        examples: [null],
      }),
    },
    {
      ref: 'CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging',
      examples: [null],
    },
  )

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging = Static<
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
>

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

export const PublicAssociationDefinitionCreateRequestSchema = Type.Object(
  {
    inverseLabel: Type.Optional(
      Type.String({
        description:
          'An optional descriptor that clarifies the reverse relationship in the association.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description:
        'A descriptor that provides context about the relationship between two associated CRM objects.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The unique identifier for the association definition.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionCreateRequest', examples: [null] },
)

export type PublicAssociationDefinitionCreateRequest = Static<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = Type.Object(
  {
    associationTypeId: Type.Integer({
      description: 'The unique identifier for the association type.',
      examples: [null],
    }),
    inverseLabel: Type.Optional(
      Type.String({
        description:
          'An optional descriptor for the inverse relationship between associated records.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description:
        'A descriptor that provides context about the relationship between associated records.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionUpdateRequest', examples: [null] },
)

export type PublicAssociationDefinitionUpdateRequest = Static<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cpq.price_books.read': '',
        'crm.objects.appointments.read': '',
        'crm.objects.appointments.sensitive.read.v2': '',
        'crm.objects.appointments.sensitive.write.v2': '',
        'crm.objects.appointments.write': '',
        'crm.objects.calls.read': '',
        'crm.objects.calls.write': '',
        'crm.objects.carts.read': '',
        'crm.objects.carts.write': '',
        'crm.objects.commercepayments.read': '',
        'crm.objects.commercepayments.write': '',
        'crm.objects.companies.highly_sensitive.read.v2': '',
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.read': '',
        'crm.objects.companies.sensitive.read.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.contracts.read': '',
        'crm.objects.courses.read': '',
        'crm.objects.courses.write': '',
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.objects.deals.highly_sensitive.read.v2': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.read': '',
        'crm.objects.deals.sensitive.read.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.emails.read': '',
        'crm.objects.emails.write': '',
        'crm.objects.feedback_submissions.read': '',
        'crm.objects.forecasts.read': '',
        'crm.objects.goals.read': '',
        'crm.objects.goals.write': '',
        'crm.objects.invoices.read': '',
        'crm.objects.invoices.write': '',
        'crm.objects.leads.read': '',
        'crm.objects.leads.write': '',
        'crm.objects.line_items.read': '',
        'crm.objects.line_items.write': '',
        'crm.objects.listings.read': '',
        'crm.objects.listings.write': '',
        'crm.objects.meetings.read': '',
        'crm.objects.meetings.write': '',
        'crm.objects.notes.read': '',
        'crm.objects.notes.write': '',
        'crm.objects.orders.read': '',
        'crm.objects.orders.write': '',
        'crm.objects.partner-clients.read': '',
        'crm.objects.partner-clients.write': '',
        'crm.objects.partner-services.read': '',
        'crm.objects.partner-services.write': '',
        'crm.objects.products.read': '',
        'crm.objects.products.write': '',
        'crm.objects.projects.highly_sensitive.read': '',
        'crm.objects.projects.highly_sensitive.write': '',
        'crm.objects.projects.read': '',
        'crm.objects.projects.sensitive.read': '',
        'crm.objects.projects.sensitive.write': '',
        'crm.objects.projects.write': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'crm.objects.services.read': '',
        'crm.objects.services.write': '',
        'crm.objects.subscriptions.read': '',
        'crm.objects.subscriptions.write': '',
        'crm.objects.tasks.read': '',
        'crm.objects.tasks.write': '',
        'crm.objects.tickets.highly_sensitive.read': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.read': '',
        'crm.objects.tickets.sensitive.read': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'e-commerce': '',
        'media_bridge.read': '',
        'revenue.contracts.read': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.price_books.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.calls.read': { user: ['public', 'private'], developer: false },
    'crm.objects.calls.write': { user: ['public', 'private'], developer: false },
    'crm.objects.carts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.carts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.companies.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.companies.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contracts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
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
    'crm.objects.deals.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.emails.read': { user: ['public', 'private'], developer: false },
    'crm.objects.emails.write': { user: ['public', 'private'], developer: false },
    'crm.objects.feedback_submissions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.meetings.read': { user: ['public', 'private'], developer: false },
    'crm.objects.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.read': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.write': { user: ['public', 'private'], developer: false },
    'crm.objects.orders.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.orders.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.highly_sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.highly_sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tasks.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tasks.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'e-commerce': { portal: ['public', 'private'], developer: false },
    'media_bridge.read': { portal: ['public', 'private'], developer: false },
    'revenue.contracts.read': { portal: ['public', 'private'], developer: false },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
