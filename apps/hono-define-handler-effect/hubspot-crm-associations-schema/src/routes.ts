import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AssociationSpecWithLabelSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "The category of the association, which can be 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', or 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  fromObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the object type ID from which the association originates.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the label for the association, which is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the object type ID to which the association points.',
      jsonSchemaExamples: [null],
    }),
  ),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the unique identifier for the type of association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  jsonSchemaExamples: [null],
})

export type AssociationSpecWithLabel = Schema.Schema.Type<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The maximum number of target object IDs that can be associated with a single source object.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer used to uniquely identify a specific association type within its category.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationCreateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema).annotate({
    description:
      'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = Schema.Schema.Type<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Defines the maximum number of target object IDs that can be associated.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'A unique identifier for the association type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema).annotate({
    description:
      'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = Schema.Schema.Type<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicAssociationSpecSchema = Schema.Struct({
  category: Schema.String.annotate({
    description:
      'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'A unique integer identifier for the specific association type within its category.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationSpec = Schema.Schema.Type<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationSpecSchema).annotate({
    description:
      'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationSpec = Schema.Schema.Type<
  typeof BatchInputPublicAssociationSpecSchema
>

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
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string that categorizes the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error condition, with each key mapping to an array of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier for this error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation. Each error provides details about the issue.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional information about the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array containing the results of the batch operation. Each result corresponds to an object processed in the batch.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponse = Schema.Schema.Type<typeof BatchResponseSchema>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer value used to uniquely identify a specific association type within its Association Category.',
    jsonSchemaExamples: [null],
  }),
  userEnforcedMaxToObjectIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of object IDs that a user can enforce for associations.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateResult = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch update operation was completed.',
      jsonSchemaExamples: [null],
    }),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'URLs linking to documentation or resources associated with the batch update operation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the batch update operation was requested.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema).annotate({
      description:
        'An array of results from the batch update operation. Each item in the array is a PublicAssociationDefinitionConfigurationUpdateResult object.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch update operation started.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        'The current status of the batch update operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    errors: Schema.optionalKey(
      Schema.Array(StandardErrorSchema).annotate({
        description:
          'An array of errors encountered during the batch operation, each detailing a specific issue that occurred.',
        jsonSchemaExamples: [null],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    numErrors: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of errors encountered during the batch operation.',
        jsonSchemaExamples: [null],
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema).annotate({
      description:
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors =
  Schema.Schema.Type<
    typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
  >

export const PublicAssociationDefinitionUserConfigurationSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A descriptor providing context about the relationship between associated records.',
      jsonSchemaExamples: [null],
    }),
  ),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'A unique integer identifier for the association type within its category.',
    jsonSchemaExamples: [null],
  }),
  userEnforcedMaxToObjectIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of target object IDs that a user can enforce in an association.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionUserConfiguration = Schema.Schema.Type<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A collection of URLs linking to related documentation or resources associated with the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
    description:
      'An array of user configurations for public association definitions, representing the outcome of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfiguration = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    errors: Schema.optionalKey(
      Schema.Array(StandardErrorSchema).annotate({
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        jsonSchemaExamples: [null],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'An object containing key-value pairs where each key is a link name and each value is a URI string related to the operation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    numErrors: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of errors encountered during the batch operation.',
        jsonSchemaExamples: [null],
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
      description:
        'An array of results from the batch operation, each item representing a public association definition user configuration.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors =
  Schema.Schema.Type<
    typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
  >

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = Schema.Struct({
  results: Schema.Array(AssociationSpecWithLabelSchema).annotate({
    description:
      'An array of association specifications with labels, where each item defines a specific association type between two object types. Each specification includes details such as category, typeId, and labels.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseAssociationSpecWithLabelNoPaging = Schema.Schema.Type<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  Schema.Struct({
    results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
      description:
        'An array of PublicAssociationDefinitionUserConfiguration objects, each representing a user configuration for an association definition.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging =
  Schema.Schema.Type<
    typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
  >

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
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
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

export const PublicAssociationDefinitionCreateRequestSchema = Schema.Struct({
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional descriptor that clarifies the reverse relationship in the association.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description:
      'A descriptor that provides context about the relationship between two associated CRM objects.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The unique identifier for the association definition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionCreateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = Schema.Struct({
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the association type.',
    jsonSchemaExamples: [null],
  }),
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional descriptor for the inverse relationship between associated records.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description:
      'A descriptor that provides context about the relationship between associated records.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionUpdateRequest = Schema.Schema.Type<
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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmAssociations202609DefinitionsConfigurationsAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  ),
})

export const getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
    ),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
        BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema,
      ]),
    ),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPublicAssociationSpecSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSchema),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
        BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema,
      ]),
    ),
  })

export const getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema),
})

export const putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicAssociationDefinitionUpdateRequestSchema),
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicAssociationDefinitionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema),
})

export const deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        associationTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })
