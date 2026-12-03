import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AgentActorSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL to the avatar image of the agent.',
      jsonSchemaExamples: [null],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the email address of the agent.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A string that uniquely identifies the agent actor.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the agent.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('AGENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('AGENT')))
    .annotate({
      description:
        "A string representing the type of actor, which is always 'AGENT' for this component.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AgentActor = Schema.Schema.Type<typeof AgentActorSchema>

export const BatchInputStringSchema = Schema.Struct({
  inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings that are required for the batch operation. Each item in the array is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputString = Schema.Schema.Type<typeof BatchInputStringSchema>

export const BotActorSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of the avatar image for the bot actor.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A string representing the unique identifier for the bot actor.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the bot actor.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('BOT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('BOT')))
    .annotate({
      description:
        "A string indicating the type of actor, which is always 'BOT' for this component.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type BotActor = Schema.Schema.Type<typeof BotActorSchema>

export const IntegratorActorSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string containing the URL or identifier for the avatar image of the integrator actor.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A string that uniquely identifies the integrator actor.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'A string representing the name of the integrator actor.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('INTEGRATOR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INTEGRATOR')))
    .annotate({
      description: "A string representing the type of actor, with the default value 'INTEGRATOR'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type IntegratorActor = Schema.Schema.Type<typeof IntegratorActorSchema>

export const SystemActorSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A string that uniquely identifies the system actor.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('SYSTEM')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SYSTEM')))
    .annotate({
      description:
        "A string that specifies the type of actor, which is 'SYSTEM' for this component.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type SystemActor = Schema.Schema.Type<typeof SystemActorSchema>

export const VisitorActorSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string representing the URL of the visitor's avatar image.",
      jsonSchemaExamples: [null],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the email address of the visitor.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A string representing the unique identifier for the visitor actor.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the name of the visitor.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('VISITOR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('VISITOR')))
    .annotate({
      description: "A string indicating the type of actor, which is 'VISITOR' for this component.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type VisitorActor = Schema.Schema.Type<typeof VisitorActorSchema>

export const EmailActorSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'A string containing the email address associated with the actor.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'A string that uniquely identifies the email actor.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('EMAIL')
    .pipe(Schema.withDecodingDefault(Effect.succeed('EMAIL')))
    .annotate({
      description: "A string representing the type of actor, which defaults to 'EMAIL'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type EmailActor = Schema.Schema.Type<typeof EmailActorSchema>

export const LlmActorSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of the avatar image for the LLM actor.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A unique identifier for the LLM actor, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the LLM actor, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('LLM')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LLM')))
    .annotate({
      description:
        "A string indicating the type of actor, which is always 'LLM' for this component.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type LlmActor = Schema.Schema.Type<typeof LlmActorSchema>

export const PublicActorSchema = Schema.Union([
  AgentActorSchema,
  BotActorSchema,
  IntegratorActorSchema,
  SystemActorSchema,
  VisitorActorSchema,
  EmailActorSchema,
  LlmActorSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type PublicActor = Schema.Schema.Type<typeof PublicActorSchema>

export const BatchResponsePublicActorSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to their corresponding URIs, which may provide additional information or resources related to the batch operation.',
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
  results: Schema.Array(PublicActorSchema).annotate({
    description: 'An array of PublicActor objects representing the results of the batch operation.',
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

export type BatchResponsePublicActor = Schema.Schema.Type<typeof BatchResponsePublicActorSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail.',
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
      description:
        'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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
      'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error.',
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
    description: 'A string indicating the category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error condition, with properties as arrays of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects, providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier for the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs with documentation about the error or recommended remediation steps.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing the error message.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The status of the error as a string.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponsePublicActorWithErrorsSchema = Schema.Struct({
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
        'An array of StandardError objects detailing any errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing key-value pairs of link names to their associated URIs.',
      jsonSchemaExamples: [null],
    }),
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
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicActorSchema).annotate({
    description: 'An array of PublicActor objects representing the results of the batch operation.',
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

export type BatchResponsePublicActorWithErrors = Schema.Schema.Type<
  typeof BatchResponsePublicActorWithErrorsSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A string token used to fetch the next set of results in a paginated response.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the URL link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const PublicFileSchema = Schema.Struct({
  fileId: Schema.String.annotate({
    description: 'A string representing the unique identifier for the file.',
    jsonSchemaExamples: [null],
  }),
  fileUsageType: Schema.Literals([
    'AUDIO',
    'IMAGE',
    'OTHER',
    'STICKER',
    'VOICE_RECORDING',
  ]).annotate({
    description:
      "A string indicating the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the file.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('FILE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FILE')))
    .annotate({
      description: "A string indicating the type of the object, which is 'FILE' by default.",
      jsonSchemaExamples: [null],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL where the file can be accessed.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicFile = Schema.Schema.Type<typeof PublicFileSchema>

export const PublicLocationSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing the address of the location.',
      jsonSchemaExamples: [null],
    }),
  ),
  latitude: Schema.Number.annotate({
    description: 'A number indicating the latitude of the location.',
    jsonSchemaExamples: [null],
  }),
  longitude: Schema.Number.annotate({
    description: 'A number indicating the longitude of the location.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the location.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('LOCATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LOCATION')))
    .annotate({
      description:
        "A string representing the type of the component, which is 'LOCATION' by default.",
      jsonSchemaExamples: [null],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing a URL associated with the location.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicLocation = Schema.Schema.Type<typeof PublicLocationSchema>

export const ContactAddressSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The city where the contact is located. It is a string representing the city name.',
      jsonSchemaExamples: [null],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country where the contact is located. It is a string representing the country name.',
      jsonSchemaExamples: [null],
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code representing the country of the contact. It is a string, typically an ISO 3166-1 alpha-2 country code.',
      jsonSchemaExamples: [null],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state or region where the contact is located. It is a string representing the state or region name.',
      jsonSchemaExamples: [null],
    }),
  ),
  street: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The street address of the contact. It is a string representing the street name and number.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK']).annotate({
      description: "The type of address, indicating whether it is a 'HOME' or 'WORK' address.",
      jsonSchemaExamples: [null],
    }),
  ),
  zip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The postal code for the contact's address. It is a string representing the ZIP or postal code.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactAddress = Schema.Schema.Type<typeof ContactAddressSchema>

export const ContactEmailSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email address of the contact. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK']).annotate({
      description: "The type of email address, which can be either 'HOME' or 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactEmail = Schema.Schema.Type<typeof ContactEmailSchema>

export const ContactNameSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the first name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the last name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  middleName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional string representing the middle name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
      jsonSchemaExamples: [null],
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactName = Schema.Schema.Type<typeof ContactNameSchema>

export const ContactOrgSchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the company the contact is associated with.',
      jsonSchemaExamples: [null],
    }),
  ),
  department: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The department within the company where the contact works.',
      jsonSchemaExamples: [null],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The professional title or position held by the contact within the company.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactOrg = Schema.Schema.Type<typeof ContactOrgSchema>

export const ContactPhoneSchema = Schema.Struct({
  phone: Schema.String.annotate({
    description: 'The phone number associated with the contact. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.optionalKey(
    Schema.Literals(['CELL', 'HOME', 'MAIN', 'WORK']).annotate({
      description: "The type of phone, which can be 'CELL', 'MAIN', 'HOME', or 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactPhone = Schema.Schema.Type<typeof ContactPhoneSchema>

export const ContactUrlSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK']).annotate({
      description: "The type of URL, which can be either 'HOME' or 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
  url: Schema.String.annotate({
    description: 'The actual URL string associated with the contact.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactUrl = Schema.Schema.Type<typeof ContactUrlSchema>

export const ContactProfileSchema = Schema.Struct({
  addresses: Schema.Array(ContactAddressSchema).annotate({
    description:
      'An array of addresses associated with the contact, where each address includes type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
    jsonSchemaExamples: [null],
  }),
  emails: Schema.Array(ContactEmailSchema).annotate({
    description:
      'An array of email addresses associated with the contact, where each email includes type (e.g., HOME, WORK) and the email address itself.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(ContactNameSchema),
  org: Schema.optionalKey(ContactOrgSchema),
  phones: Schema.Array(ContactPhoneSchema).annotate({
    description:
      'An array of phone numbers associated with the contact, where each phone number includes type (e.g., CELL, MAIN, HOME, WORK) and the phone number itself.',
    jsonSchemaExamples: [null],
  }),
  urls: Schema.Array(ContactUrlSchema).annotate({
    description:
      'An array of URLs associated with the contact, where each URL includes type (e.g., HOME, WORK) and the URL itself.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactProfile = Schema.Schema.Type<typeof ContactProfileSchema>

export const PublicContactSchema = Schema.Struct({
  contactProfile: ContactProfileSchema,
  type: Schema.Literal('CONTACT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTACT')))
    .annotate({
      description: "A string indicating the type of the object, which is 'CONTACT' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicContact = Schema.Schema.Type<typeof PublicContactSchema>

export const PublicUnsupportedContentSchema = Schema.Struct({
  type: Schema.Literal('UNSUPPORTED_CONTENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNSUPPORTED_CONTENT')))
    .annotate({
      description:
        "A string indicating the type of content. The default value is 'UNSUPPORTED_CONTENT', and it must be 'UNSUPPORTED_CONTENT'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicUnsupportedContent = Schema.Schema.Type<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = Schema.Struct({
  fileId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the ID of a file associated with the message header, formatted as an int64.',
        jsonSchemaExamples: [null],
      }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the text content of the message header.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('MESSAGE_HEADER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MESSAGE_HEADER')))
    .annotate({
      description:
        "A string indicating the type of the message header. The default and only valid value is 'MESSAGE_HEADER'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageHeader = Schema.Schema.Type<typeof PublicMessageHeaderSchema>

export const QuickReplySchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable label for the quick reply, displayed to the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description: 'The actual content or data of the quick reply, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  valueType: Schema.Literals(['TEXT', 'URL']).annotate({
    description: "Indicates the type of the value, which can be either 'TEXT' or 'URL'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type QuickReply = Schema.Schema.Type<typeof QuickReplySchema>

export const PublicQuickRepliesSchema = Schema.Struct({
  allowMultiSelect: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the user can select multiple quick replies at once.',
    jsonSchemaExamples: [null],
  }),
  allowUserInput: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
    jsonSchemaExamples: [null],
  }),
  quickReplies: Schema.Array(QuickReplySchema).annotate({
    description:
      'An array of QuickReply objects, each representing a single quick reply option available to the user.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('QUICK_REPLIES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('QUICK_REPLIES')))
    .annotate({
      description:
        "A string indicating the type of the component, with a default value of 'QUICK_REPLIES'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicQuickReplies = Schema.Schema.Type<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = Schema.Struct({
  contentId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the ID of the content associated with the template. This is a 64-bit integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  crmObjectIds: Schema.Record(
    Schema.String,
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object that maps CRM object names to their respective IDs, where each ID is a 64-bit integer.',
    jsonSchemaExamples: [null],
  }),
  mappedTemplateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  parameters: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing key-value pairs where each key is a parameter name and each value is a string representing the parameter value.',
    jsonSchemaExamples: [null],
  }),
  rootMicId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the root MIC ID associated with the template. This is a 64-bit integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  type: Schema.Literal('WHATSAPP_TEMPLATE_METADATA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WHATSAPP_TEMPLATE_METADATA')))
    .annotate({
      description:
        "A string representing the type of the metadata, which is always 'WHATSAPP_TEMPLATE_METADATA'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicWhatsAppTemplateMetadata = Schema.Schema.Type<
  typeof PublicWhatsAppTemplateMetadataSchema
>

export const SocialMetadataSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the media content.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the media.',
      jsonSchemaExamples: [null],
    }),
  ),
  mediaTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the media content.',
      jsonSchemaExamples: [null],
    }),
  ),
  mediaType: Schema.Literals([
    'ARTICLE',
    'AUDIO',
    'CAROUSEL',
    'DOCUMENT',
    'GIF',
    'LINK',
    'NONE',
    'PHOTO',
    'POLL',
    'STORY',
    'VIDEO',
  ]).annotate({
    description:
      "The type of media represented, such as 'PHOTO', 'VIDEO', 'CAROUSEL', etc. This is a required field.",
    jsonSchemaExamples: [null],
  }),
  mediaUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where the media can be accessed.',
      jsonSchemaExamples: [null],
    }),
  ),
  mediaUrlString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of the media.',
      jsonSchemaExamples: [null],
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the thumbnail image for the media.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type SocialMetadata = Schema.Schema.Type<typeof SocialMetadataSchema>

export const PublicSocialMetadataAttachmentSchema = Schema.Struct({
  socialMetadata: SocialMetadataSchema,
  type: Schema.Literal('SOCIAL_MEDIA_METADATA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SOCIAL_MEDIA_METADATA')))
    .annotate({
      description:
        "A string indicating the type of metadata, which is always 'SOCIAL_MEDIA_METADATA'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSocialMetadataAttachment = Schema.Schema.Type<
  typeof PublicSocialMetadataAttachmentSchema
>

export const PublicClientSchema = Schema.Struct({
  clientType: Schema.Literals(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN']).annotate({
    description:
      "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
    jsonSchemaExamples: [null],
  }),
  integrationAppId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An optional identifier for the integration application associated with the client. It is an integer value.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicClient = Schema.Schema.Type<typeof PublicClientSchema>

export const PublicDeliveryIdentifierSchema = Schema.Struct({
  type: Schema.Literals([
    'CHANNEL_SPECIFIC_OPAQUE_ID',
    'HS_EMAIL_ADDRESS',
    'HS_PHONE_NUMBER',
    'HS_SHORT_CODE',
  ]).annotate({
    description:
      "A string indicating the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'A string representing the actual value of the delivery identifier, such as an email address or phone number.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicDeliveryIdentifier = Schema.Schema.Type<typeof PublicDeliveryIdentifierSchema>

export const PublicRecipientSchema = Schema.Struct({
  actorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the actor, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  deliveryIdentifier: PublicDeliveryIdentifierSchema,
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the recipient, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  recipientField: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a specific field related to the recipient.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicRecipient = Schema.Schema.Type<typeof PublicRecipientSchema>

export const PublicSenderSchema = Schema.Struct({
  actorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the sender, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the sender, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  senderField: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string field associated with the sender, purpose unspecified.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSender = Schema.Schema.Type<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string containing a description of the error encountered during message processing.',
      jsonSchemaExamples: [null],
    }),
  ),
  errorMessageTokens: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageFailureDetails = Schema.Schema.Type<
  typeof PublicMessageFailureDetailsSchema
>

export const PublicMessageStatusSchema = Schema.Struct({
  failureDetails: Schema.optionalKey(PublicMessageFailureDetailsSchema),
  statusType: Schema.Literals(['FAILED', 'READ', 'RECEIVED', 'SENT']).annotate({
    description:
      "The type of status for the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageStatus = Schema.Schema.Type<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this message is archived.',
    jsonSchemaExamples: [null],
  }),
  attachments: Schema.Array(
    Schema.Union([
      PublicFileSchema,
      PublicLocationSchema,
      PublicContactSchema,
      PublicUnsupportedContentSchema,
      PublicMessageHeaderSchema,
      PublicQuickRepliesSchema,
      PublicWhatsAppTemplateMetadataSchema,
      PublicSocialMetadataAttachmentSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of attachments included with this message, which can be of various types such as files, locations, or social media metadata.',
    jsonSchemaExamples: [null],
  }),
  channelAccountId: Schema.String.annotate({
    description: 'The identifier of the channel account associated with this message.',
    jsonSchemaExamples: [null],
  }),
  channelId: Schema.String.annotate({
    description: 'The identifier of the channel through which this message was sent.',
    jsonSchemaExamples: [null],
  }),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description: 'The identifier of the conversation thread to which this message belongs.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this message was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the actor who created this message.',
    jsonSchemaExamples: [null],
  }),
  direction: Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
    description: "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this message.',
    jsonSchemaExamples: [null],
  }),
  inReplyToId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the message to which this message is a reply, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description:
      'An array of recipients of this message, each represented as a PublicRecipient object.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rich text content of the message, which may include formatting.',
      jsonSchemaExamples: [null],
    }),
  ),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description:
      'An array of senders involved in this message, each represented as a PublicSender object.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.optionalKey(PublicMessageStatusSchema),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the message, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  text: Schema.String.annotate({
    description: 'The plain text content of the message.',
    jsonSchemaExamples: [null],
  }),
  truncationStatus: Schema.Literals([
    'NOT_TRUNCATED',
    'TRUNCATED',
    'TRUNCATED_TO_MOST_RECENT_REPLY',
  ]).annotate({
    description:
      "Indicates the truncation status of the message content, with possible values being 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', or 'TRUNCATED'.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('MESSAGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MESSAGE')))
    .annotate({
      description: "The type of the message, which is always 'MESSAGE'.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this message was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicConversationsMessage = Schema.Schema.Type<typeof PublicConversationsMessageSchema>

export const PublicCommentSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the comment is archived.',
    jsonSchemaExamples: [null],
  }),
  attachments: Schema.Array(
    Schema.Union([
      PublicFileSchema,
      PublicLocationSchema,
      PublicContactSchema,
      PublicUnsupportedContentSchema,
      PublicMessageHeaderSchema,
      PublicQuickRepliesSchema,
      PublicWhatsAppTemplateMetadataSchema,
      PublicSocialMetadataAttachmentSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of attachments associated with the comment, which can include files, locations, contacts, and other types of content.',
    jsonSchemaExamples: [null],
  }),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description: 'The unique identifier of the conversation thread to which this comment belongs.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the comment was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the user who created the comment.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the comment.',
    jsonSchemaExamples: [null],
  }),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description:
      'An array of recipients associated with the comment, each represented by a PublicRecipient object.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.String.annotate({
    description: 'The rich text content of the comment, which may include formatting.',
    jsonSchemaExamples: [null],
  }),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description:
      'An array of senders associated with the comment, each represented by a PublicSender object.',
    jsonSchemaExamples: [null],
  }),
  text: Schema.String.annotate({
    description: 'The plain text content of the comment.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('COMMENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMMENT')))
    .annotate({
      description: "The type of the message, which is always 'COMMENT' for this component.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the comment was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicComment = Schema.Schema.Type<typeof PublicCommentSchema>

export const PublicWelcomeMessageSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this welcome message is archived.',
    jsonSchemaExamples: [null],
  }),
  channelAccountId: Schema.String.annotate({
    description:
      'The unique identifier for the channel account associated with this welcome message.',
    jsonSchemaExamples: [null],
  }),
  channelId: Schema.String.annotate({
    description:
      'The unique identifier for the channel through which this welcome message is sent.',
    jsonSchemaExamples: [null],
  }),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description:
      'The unique identifier for the conversation thread to which this welcome message belongs.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this welcome message was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the user or system that created this welcome message.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this welcome message.',
    jsonSchemaExamples: [null],
  }),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description: 'An array of objects representing the recipients of this welcome message.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rich text content of the welcome message, which may include formatting.',
      jsonSchemaExamples: [null],
    }),
  ),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description: 'An array of objects representing the senders of this welcome message.',
    jsonSchemaExamples: [null],
  }),
  text: Schema.String.annotate({
    description: 'The plain text content of the welcome message.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('WELCOME_MESSAGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WELCOME_MESSAGE')))
    .annotate({
      description:
        "A string indicating the type of message, which is 'WELCOME_MESSAGE' by default.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when this welcome message was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicWelcomeMessage = Schema.Schema.Type<typeof PublicWelcomeMessageSchema>

export const PublicAssignmentMessageSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this message is archived.',
    jsonSchemaExamples: [null],
  }),
  assignedFrom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the actor from whom the conversation was assigned.',
      jsonSchemaExamples: [null],
    }),
  ),
  assignedTo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the actor to whom the conversation is assigned.',
      jsonSchemaExamples: [null],
    }),
  ),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description: 'The unique identifier of the conversation thread associated with this message.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this message was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the actor who created this message.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this assignment message.',
    jsonSchemaExamples: [null],
  }),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description:
      'An array of recipients involved in this message, each represented by a PublicRecipient object.',
    jsonSchemaExamples: [null],
  }),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description:
      'An array of senders involved in this message, each represented by a PublicSender object.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('ASSIGNMENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASSIGNMENT')))
    .annotate({
      description: "The type of message, which is 'ASSIGNMENT'.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this message was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssignmentMessage = Schema.Schema.Type<typeof PublicAssignmentMessageSchema>

export const PublicThreadStatusChangeSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this status change has been archived.',
    jsonSchemaExamples: [null],
  }),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description: 'The unique identifier of the conversation thread whose status is being changed.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this status change was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the user or system that created this status change.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this status change.',
    jsonSchemaExamples: [null],
  }),
  newStatus: Schema.Literals(['CLOSED', 'OPEN']).annotate({
    description:
      "A string representing the new status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
    jsonSchemaExamples: [null],
  }),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description: 'An array of objects representing the recipients involved in this status change.',
    jsonSchemaExamples: [null],
  }),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description: 'An array of objects representing the senders involved in this status change.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('THREAD_STATUS_CHANGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('THREAD_STATUS_CHANGE')))
    .annotate({
      description: "A string indicating the type of change. Defaults to 'THREAD_STATUS_CHANGE'.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when this status change was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicThreadStatusChange = Schema.Schema.Type<typeof PublicThreadStatusChangeSchema>

export const PublicThreadInboxChangeSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this inbox change event has been archived.',
    jsonSchemaExamples: [null],
  }),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description:
      'The unique identifier for the conversation thread associated with this inbox change.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this inbox change was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the user or system that created this inbox change.',
    jsonSchemaExamples: [null],
  }),
  fromInboxId: Schema.String.annotate({
    description: 'The unique identifier of the inbox from which the thread is moved.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this inbox change event.',
    jsonSchemaExamples: [null],
  }),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description:
      'An array of objects representing the recipients involved in the conversation thread.',
    jsonSchemaExamples: [null],
  }),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description:
      'An array of objects representing the senders involved in the conversation thread.',
    jsonSchemaExamples: [null],
  }),
  toInboxId: Schema.String.annotate({
    description: 'The unique identifier of the inbox to which the thread is moved.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('THREAD_INBOX_CHANGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('THREAD_INBOX_CHANGE')))
    .annotate({
      description: "A string indicating the type of change, which is 'THREAD_INBOX_CHANGE'.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this inbox change was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicThreadInboxChange = Schema.Schema.Type<typeof PublicThreadInboxChangeSchema>

export const CollectionResponsePublicMessageForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(
    Schema.Union([
      PublicConversationsMessageSchema,
      PublicCommentSchema,
      PublicWelcomeMessageSchema,
      PublicAssignmentMessageSchema,
      PublicThreadStatusChangeSchema,
      PublicThreadInboxChangeSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of public messages, which can include various types such as conversations messages, comments, welcome messages, assignment messages, thread status changes, and thread inbox changes.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicMessageForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicMessageForwardPagingSchema
>

export const PublicThreadAssociationsSchema = Schema.Struct({
  associatedTicketId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the associated ticket, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicThreadAssociations = Schema.Schema.Type<typeof PublicThreadAssociationsSchema>

export const PublicThreadSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the thread is archived.',
    jsonSchemaExamples: [null],
  }),
  assignedTo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user to whom the thread is assigned.',
      jsonSchemaExamples: [null],
    }),
  ),
  associatedContactId: Schema.String.annotate({
    description: 'The identifier of the contact associated with the thread.',
    jsonSchemaExamples: [null],
  }),
  closedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the thread was closed, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the thread was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the conversation thread.',
    jsonSchemaExamples: [null],
  }),
  inboxId: Schema.String.annotate({
    description: 'The identifier of the inbox where the thread is located.',
    jsonSchemaExamples: [null],
  }),
  latestMessageReceivedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the latest message was received, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  latestMessageSentTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the latest message was sent, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  latestMessageTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of the latest message in the thread, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  originalChannelAccountId: Schema.String.annotate({
    description: 'The identifier of the original channel account associated with the thread.',
    jsonSchemaExamples: [null],
  }),
  originalChannelId: Schema.String.annotate({
    description: 'The identifier of the original channel where the thread was initiated.',
    jsonSchemaExamples: [null],
  }),
  spam: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the thread is marked as spam.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CLOSED', 'OPEN']).annotate({
    description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
    jsonSchemaExamples: [null],
  }),
  threadAssociations: Schema.optionalKey(PublicThreadAssociationsSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicThread = Schema.Schema.Type<typeof PublicThreadSchema>

export const CollectionResponsePublicThreadForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicThreadSchema).annotate({
    description:
      'An array of PublicThread objects, representing the individual threads in the collection.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicThreadForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicThreadForwardPagingSchema
>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'A string token used to identify the position before the current page in the pagination sequence.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that links to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const PublicChannelSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the channel, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the channel, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannel = Schema.Schema.Type<typeof PublicChannelSchema>

export const CollectionResponseWithTotalPublicChannelSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicChannelSchema).annotate({
    description:
      'An array containing the public channel objects. Each item in the array is a reference to a PublicChannel schema.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of public channels available. It is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicChannel = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicChannelSchema
>

export const PublicChannelAccountSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is currently active.',
    jsonSchemaExamples: [null],
  }),
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the channel account was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  authorized: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is authorized.',
    jsonSchemaExamples: [null],
  }),
  channelId: Schema.String.annotate({
    description:
      'The unique identifier for the channel associated with this account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the channel account was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  id: Schema.String.annotate({
    description: 'The unique identifier for the channel account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  inboxId: Schema.String.annotate({
    description:
      'The unique identifier for the inbox associated with this channel account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the channel account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelAccount = Schema.Schema.Type<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicChannelAccountSchema).annotate({
    description:
      'An array of public channel account objects, each containing details about a specific channel account.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of public channel accounts available. It is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicChannelAccount = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicInboxSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the inbox is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the inbox was archived, in ISO 8601 format. This property is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the inbox was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the inbox. It is a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the inbox. It is a string.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literals(['HELP_DESK', 'INBOX']).annotate({
    description: "The type of the inbox, which can be either 'INBOX' or 'HELP_DESK'.",
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the inbox was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicInbox = Schema.Schema.Type<typeof PublicInboxSchema>

export const CollectionResponseWithTotalPublicInboxSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicInboxSchema).annotate({
    description:
      'An array of public inbox objects, each representing a single inbox with its details.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of public inboxes available. It is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicInbox = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicInboxSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'Further information about the error, represented as an array of ErrorDetail objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. It is an object with string properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error. It is a string.',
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

export const PublicFileEggSchema = Schema.Struct({
  fileId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the file.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('FILE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FILE')))
    .annotate({
      description: "A string indicating the type of the component, which is always 'FILE'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicFileEgg = Schema.Schema.Type<typeof PublicFileEggSchema>

export const PublicQuickRepliesEggSchema = Schema.Struct({
  quickReplies: Schema.Array(QuickReplySchema).annotate({
    description:
      'An array of QuickReply objects, each representing an individual quick reply option available to the user.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('QUICK_REPLIES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('QUICK_REPLIES')))
    .annotate({
      description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicQuickRepliesEgg = Schema.Schema.Type<typeof PublicQuickRepliesEggSchema>

export const PublicSocialMediaEggSchema = Schema.Struct({
  socialMetadata: SocialMetadataSchema,
  type: Schema.Literal('SOCIAL_MEDIA_METADATA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SOCIAL_MEDIA_METADATA')))
    .annotate({
      description:
        "A string that specifies the type of the component. The default value is 'SOCIAL_MEDIA_METADATA'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSocialMediaEgg = Schema.Schema.Type<typeof PublicSocialMediaEggSchema>

export const PublicCommentEggSchema = Schema.Struct({
  attachments: Schema.Array(
    Schema.Union([
      PublicFileEggSchema,
      PublicQuickRepliesEggSchema,
      PublicSocialMediaEggSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of attachments associated with the comment. Each attachment can be a file, quick reply, or social media metadata.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string containing the rich text content of the comment, allowing for formatting.',
      jsonSchemaExamples: [null],
    }),
  ),
  text: Schema.String.annotate({
    description: 'A string containing the plain text content of the comment.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('COMMENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMMENT')))
    .annotate({
      description: "A string indicating the type of the object, which is 'COMMENT' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCommentEgg = Schema.Schema.Type<typeof PublicCommentEggSchema>

export const PublicRecipientEggSchema = Schema.Struct({
  actorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the actor, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  deliveryIdentifiers: Schema.Array(PublicDeliveryIdentifierSchema).annotate({
    description:
      'An array of delivery identifiers, each represented by a PublicDeliveryIdentifier object, used to specify the methods or channels through which the recipient can receive messages.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the recipient, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  recipientField: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A field associated with the recipient, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicRecipientEgg = Schema.Schema.Type<typeof PublicRecipientEggSchema>

export const PublicConversationsMessageEggSchema = Schema.Struct({
  attachments: Schema.Array(
    Schema.Union([
      PublicFileEggSchema,
      PublicQuickRepliesEggSchema,
      PublicSocialMediaEggSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of attachments associated with the message. Each attachment can be a file, quick reply, or social media metadata.',
    jsonSchemaExamples: [null],
  }),
  channelAccountId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the channel account used to send the message.',
    jsonSchemaExamples: [null],
  }),
  channelId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the channel through which the message is sent.',
    jsonSchemaExamples: [null],
  }),
  recipients: Schema.Array(PublicRecipientEggSchema).annotate({
    description:
      'An array of recipient objects representing the intended recipients of the message.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the rich text content of the message.',
      jsonSchemaExamples: [null],
    }),
  ),
  senderActorId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the sender actor.',
    jsonSchemaExamples: [null],
  }),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the subject of the message.',
      jsonSchemaExamples: [null],
    }),
  ),
  text: Schema.String.annotate({
    description: 'A string containing the plain text content of the message.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('MESSAGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MESSAGE')))
    .annotate({
      description: "A string indicating the type of message. The default value is 'MESSAGE'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicConversationsMessageEgg = Schema.Schema.Type<
  typeof PublicConversationsMessageEggSchema
>

export const PublicMessageSchema = Schema.Union([
  PublicConversationsMessageSchema,
  PublicCommentSchema,
  PublicWelcomeMessageSchema,
  PublicAssignmentMessageSchema,
  PublicThreadStatusChangeSchema,
  PublicThreadInboxChangeSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type PublicMessage = Schema.Schema.Type<typeof PublicMessageSchema>

export const PublicMessageContentSchema = Schema.Struct({
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the rich text content of the message, which may include formatting and other rich text features.',
      jsonSchemaExamples: [null],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the plain text content of the message.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageContent = Schema.Schema.Type<typeof PublicMessageContentSchema>

export const PublicMessageEggSchema = Schema.Union([
  PublicConversationsMessageEggSchema,
  PublicCommentEggSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageEgg = Schema.Schema.Type<typeof PublicMessageEggSchema>

export const PublicThreadAssignRequestSchema = Schema.Struct({
  actorId: Schema.String.annotate({
    description:
      'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicThreadAssignRequest = Schema.Schema.Type<typeof PublicThreadAssignRequestSchema>

export const PublicThreadUpdateRequestSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the thread is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['CLOSED', 'OPEN']).annotate({
      description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicThreadUpdateRequest = Schema.Schema.Type<typeof PublicThreadUpdateRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'conversations.read': '', 'conversations.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'conversations.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'conversations.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postConversationsConversations202609ActorsBatchReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BatchResponsePublicActorSchema, BatchResponsePublicActorWithErrorsSchema]),
  ),
})

export const getConversationsConversations202609ActorsActorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ actorId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicActorSchema),
})

export const getConversationsConversations202609ChannelAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      channelId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      defaultPageLength: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      inboxId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicChannelAccountSchema),
})

export const getConversationsConversations202609ChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelAccountId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        archived: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicChannelAccountSchema),
  })

export const getConversationsConversations202609ChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      defaultPageLength: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicChannelSchema),
})

export const getConversationsConversations202609ChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicChannelSchema),
})

export const getConversationsConversations202609InboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      defaultPageLength: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicInboxSchema),
})

export const getConversationsConversations202609InboxesInboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inboxId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicInboxSchema),
})

export const getConversationsConversations202609ThreadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      associatedContactId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      associatedTicketId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      association: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('TICKET').annotate({ jsonSchemaExamples: [null] })),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      inboxId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      latestMessageTimestampAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      threadStatus: Schema.optionalKey(
        Schema.Literals(['CLOSED', 'OPEN']).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicThreadForwardPagingSchema),
})

export const getConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      association: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('TICKET').annotate({ jsonSchemaExamples: [null] })),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicThreadSchema),
})

export const deleteConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicThreadUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PublicThreadSchema),
})

export const putConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicThreadAssignRequestSchema),
  response: Schema.toStandardSchemaV1(PublicThreadSchema),
})

export const deleteConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const getConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicMessageForwardPagingSchema),
})

export const postConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicMessageEggSchema),
  response: Schema.toStandardSchemaV1(PublicMessageSchema),
})

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        threadId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicMessageSchema),
  })

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        threadId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        property: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicMessageContentSchema),
  })
