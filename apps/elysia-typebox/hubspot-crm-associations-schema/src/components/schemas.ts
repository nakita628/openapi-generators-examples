import { t } from 'elysia'

export const AssociationSpecWithLabelSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        "The category of the association, which can be 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', or 'WORK'.",
      default: undefined,
    }),
    fromObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string indicating the object type ID from which the association originates.',
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the label for the association, which is optional.',
      }),
    ),
    toObjectTypeId: t.Optional(
      t.String({
        example: null,
        description: 'A string indicating the object type ID to which the association points.',
      }),
    ),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier for the type of association.',
    }),
  },
  {
    example: null,
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
  },
)

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
      default: undefined,
    }),
    maxToObjectIds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The maximum number of target object IDs that can be associated with a single source object.',
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer used to uniquely identify a specific association type within its category.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema, {
      example: null,
      description:
        'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
    }),
  },
  { example: null },
)

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
      default: undefined,
    }),
    maxToObjectIds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Defines the maximum number of target object IDs that can be associated.',
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'A unique identifier for the association type.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema, {
      example: null,
      description:
        'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
    }),
  },
  { example: null },
)

export const PublicAssociationSpecSchema = t.Object(
  {
    category: t.String({
      example: null,
      description:
        'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'A unique integer identifier for the specific association type within its category.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationSpecSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationSpecSchema, {
      example: null,
      description:
        'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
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

export const StandardErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'A string that categorizes the error.' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, with each key mapping to an array of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier for this error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string indicating the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific details about the error category.',
        },
      ),
    ),
  },
  {
    example: null,
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  },
)

export const BatchResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation. Each error provides details about the issue.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional information about the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(t.Object({}, { example: null }), {
      example: null,
      description:
        'An array containing the results of the batch operation. Each result corresponds to an object processed in the batch.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
      default: undefined,
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer value used to uniquely identify a specific association type within its Association Category.',
    }),
    userEnforcedMaxToObjectIds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The maximum number of object IDs that a user can enforce for associations.',
      }),
    ),
  },
  { example: null },
)

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch update operation was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'URLs linking to documentation or resources associated with the batch update operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the batch update operation was requested.',
      }),
    ),
    results: t.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
      example: null,
      description:
        'An array of results from the batch update operation. Each item in the array is a PublicAssociationDefinitionConfigurationUpdateResult object.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch update operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch update operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  t.Object(
    {
      completedAt: t.Date({
        example: null,
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
      }),
      errors: t.Optional(
        t.Array(StandardErrorSchema, {
          example: null,
          description:
            'An array of errors encountered during the batch operation, each detailing a specific issue that occurred.',
        }),
      ),
      links: t.Optional(
        t.Record(t.String(), t.String({ example: null }), {
          example: null,
          description:
            'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
        }),
      ),
      numErrors: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          description: 'The total number of errors encountered during the batch operation.',
        }),
      ),
      requestedAt: t.Optional(
        t.Date({
          example: null,
          description:
            'The date and time when the batch operation was requested, in ISO 8601 format.',
        }),
      ),
      results: t.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
        example: null,
        description:
          'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
      }),
      startedAt: t.Date({
        example: null,
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
      }),
      status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
        example: null,
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        default: undefined,
      }),
    },
    { example: null },
  )

export const PublicAssociationDefinitionUserConfigurationSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
      default: undefined,
    }),
    label: t.Optional(
      t.String({
        example: null,
        description:
          'A descriptor providing context about the relationship between associated records.',
      }),
    ),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'A unique integer identifier for the association type within its category.',
    }),
    userEnforcedMaxToObjectIds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The maximum number of target object IDs that a user can enforce in an association.',
      }),
    ),
  },
  { example: null },
)

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A collection of URLs linking to related documentation or resources associated with the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the batch operation was requested.',
      }),
    ),
    results: t.Array(PublicAssociationDefinitionUserConfigurationSchema, {
      example: null,
      description:
        'An array of user configurations for public association definitions, representing the outcome of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing key-value pairs where each key is a link name and each value is a URI string related to the operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicAssociationDefinitionUserConfigurationSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each item representing a public association definition user configuration.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = t.Object(
  {
    results: t.Array(AssociationSpecWithLabelSchema, {
      example: null,
      description:
        'An array of association specifications with labels, where each item defines a specific association type between two object types. Each specification includes details such as category, typeId, and labels.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  t.Object(
    {
      results: t.Array(PublicAssociationDefinitionUserConfigurationSchema, {
        example: null,
        description:
          'An array of PublicAssociationDefinitionUserConfiguration objects, each representing a user configuration for an association definition.',
      }),
    },
    { example: null },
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

export const PublicAssociationDefinitionCreateRequestSchema = t.Object(
  {
    inverseLabel: t.Optional(
      t.String({
        example: null,
        description:
          'An optional descriptor that clarifies the reverse relationship in the association.',
      }),
    ),
    label: t.String({
      example: null,
      description:
        'A descriptor that provides context about the relationship between two associated CRM objects.',
    }),
    name: t.String({
      example: null,
      description: 'The unique identifier for the association definition.',
    }),
  },
  { example: null },
)

export const PublicAssociationDefinitionUpdateRequestSchema = t.Object(
  {
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the association type.',
    }),
    inverseLabel: t.Optional(
      t.String({
        example: null,
        description:
          'An optional descriptor for the inverse relationship between associated records.',
      }),
    ),
    label: t.String({
      example: null,
      description:
        'A descriptor that provides context about the relationship between associated records.',
    }),
  },
  { example: null },
)
