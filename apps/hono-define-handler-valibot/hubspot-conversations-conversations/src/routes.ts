import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AgentActorSchema = v.pipe(
  v.object({
    avatar: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL to the avatar image of the agent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the email address of the agent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string that uniquely identifies the agent actor.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the agent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('AGENT'), 'AGENT'),
      v.description(
        "A string representing the type of actor, which is always 'AGENT' for this component.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AgentActor = v.InferOutput<typeof AgentActorSchema>

export const BatchInputStringSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings that are required for the batch operation. Each item in the array is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputString = v.InferOutput<typeof BatchInputStringSchema>

export const BotActorSchema = v.pipe(
  v.object({
    avatar: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL of the avatar image for the bot actor.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier for the bot actor.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the bot actor.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('BOT'), 'BOT'),
      v.description(
        "A string indicating the type of actor, which is always 'BOT' for this component.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BotActor = v.InferOutput<typeof BotActorSchema>

export const IntegratorActorSchema = v.pipe(
  v.object({
    avatar: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string containing the URL or identifier for the avatar image of the integrator actor.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string that uniquely identifies the integrator actor.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A string representing the name of the integrator actor.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('INTEGRATOR'), 'INTEGRATOR'),
      v.description(
        "A string representing the type of actor, with the default value 'INTEGRATOR'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type IntegratorActor = v.InferOutput<typeof IntegratorActorSchema>

export const SystemActorSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('A string that uniquely identifies the system actor.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('SYSTEM'), 'SYSTEM'),
      v.description(
        "A string that specifies the type of actor, which is 'SYSTEM' for this component.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SystemActor = v.InferOutput<typeof SystemActorSchema>

export const VisitorActorSchema = v.pipe(
  v.object({
    avatar: v.optional(
      v.pipe(
        v.string(),
        v.description("A string representing the URL of the visitor's avatar image."),
        v.metadata({ examples: [null] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the email address of the visitor.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier for the visitor actor.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the name of the visitor.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('VISITOR'), 'VISITOR'),
      v.description(
        "A string indicating the type of actor, which is 'VISITOR' for this component.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type VisitorActor = v.InferOutput<typeof VisitorActorSchema>

export const EmailActorSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('A string containing the email address associated with the actor.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string that uniquely identifies the email actor.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('EMAIL'), 'EMAIL'),
      v.description("A string representing the type of actor, which defaults to 'EMAIL'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type EmailActor = v.InferOutput<typeof EmailActorSchema>

export const LlmActorSchema = v.pipe(
  v.object({
    avatar: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL of the avatar image for the LLM actor.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('A unique identifier for the LLM actor, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the LLM actor, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('LLM'), 'LLM'),
      v.description(
        "A string indicating the type of actor, which is always 'LLM' for this component.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type LlmActor = v.InferOutput<typeof LlmActorSchema>

export const PublicActorSchema = v.pipe(
  v.union([
    AgentActorSchema,
    BotActorSchema,
    IntegratorActorSchema,
    SystemActorSchema,
    VisitorActorSchema,
    EmailActorSchema,
    LlmActorSchema,
  ]),
  v.metadata({ examples: [null] }),
)

export type PublicActor = v.InferOutput<typeof PublicActorSchema>

export const BatchResponsePublicActorSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to their corresponding URIs, which may provide additional information or resources related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicActorSchema),
      v.description(
        'An array of PublicActor objects representing the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicActor = v.InferOutput<typeof BatchResponsePublicActorSchema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail.'),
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
        v.description(
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
        ),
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
        'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error.'),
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

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string indicating the category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing additional context about the error condition, with properties as arrays of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects, providing further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the unique identifier for the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to associated URIs with documentation about the error or recommended remediation steps.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing the error message.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the error as a string.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('An object providing more specific details about the error category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponsePublicActorWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing key-value pairs of link names to their associated URIs.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicActorSchema),
      v.description(
        'An array of PublicActor objects representing the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicActorWithErrors = v.InferOutput<
  typeof BatchResponsePublicActorWithErrorsSchema
>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token used to fetch the next set of results in a paginated response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the URL link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const PublicFileSchema = v.pipe(
  v.object({
    fileId: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier for the file.'),
      v.metadata({ examples: [null] }),
    ),
    fileUsageType: v.pipe(
      v.picklist(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING']),
      v.description(
        "A string indicating the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the file.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('FILE'), 'FILE'),
      v.description("A string indicating the type of the object, which is 'FILE' by default."),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL where the file can be accessed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicFile = v.InferOutput<typeof PublicFileSchema>

export const PublicLocationSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing the address of the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    latitude: v.pipe(
      v.number(),
      v.description('A number indicating the latitude of the location.'),
      v.metadata({ examples: [null] }),
    ),
    longitude: v.pipe(
      v.number(),
      v.description('A number indicating the longitude of the location.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('LOCATION'), 'LOCATION'),
      v.description(
        "A string representing the type of the component, which is 'LOCATION' by default.",
      ),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing a URL associated with the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicLocation = v.InferOutput<typeof PublicLocationSchema>

export const ContactAddressSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(
        v.string(),
        v.description(
          'The city where the contact is located. It is a string representing the city name.',
        ),
        v.metadata({ examples: [null] }),
      ),
      country: v.pipe(
        v.string(),
        v.description(
          'The country where the contact is located. It is a string representing the country name.',
        ),
        v.metadata({ examples: [null] }),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          'The code representing the country of the contact. It is a string, typically an ISO 3166-1 alpha-2 country code.',
        ),
        v.metadata({ examples: [null] }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state or region where the contact is located. It is a string representing the state or region name.',
        ),
        v.metadata({ examples: [null] }),
      ),
      street: v.pipe(
        v.string(),
        v.description(
          'The street address of the contact. It is a string representing the street name and number.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.picklist(['HOME', 'WORK']),
        v.description("The type of address, indicating whether it is a 'HOME' or 'WORK' address."),
        v.metadata({ examples: [null] }),
      ),
      zip: v.pipe(
        v.string(),
        v.description(
          "The postal code for the contact's address. It is a string representing the ZIP or postal code.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ContactAddress = v.InferOutput<typeof ContactAddressSchema>

export const ContactEmailSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('The email address of the contact. This is a required field.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['HOME', 'WORK']),
        v.description("The type of email address, which can be either 'HOME' or 'WORK'."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactEmail = v.InferOutput<typeof ContactEmailSchema>

export const ContactNameSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(
        v.string(),
        v.description('A string representing the first name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
      lastName: v.pipe(
        v.string(),
        v.description('A string representing the last name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
      middleName: v.pipe(
        v.string(),
        v.description('An optional string representing the middle name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
      prefix: v.pipe(
        v.string(),
        v.description(
          "An optional string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      suffix: v.pipe(
        v.string(),
        v.description(
          "An optional string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const ContactOrgSchema = v.pipe(
  v.partial(
    v.object({
      company: v.pipe(
        v.string(),
        v.description('The name of the company the contact is associated with.'),
        v.metadata({ examples: [null] }),
      ),
      department: v.pipe(
        v.string(),
        v.description('The department within the company where the contact works.'),
        v.metadata({ examples: [null] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The professional title or position held by the contact within the company.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ContactOrg = v.InferOutput<typeof ContactOrgSchema>

export const ContactPhoneSchema = v.pipe(
  v.object({
    phone: v.pipe(
      v.string(),
      v.description('The phone number associated with the contact. This is a required field.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['CELL', 'HOME', 'MAIN', 'WORK']),
        v.description("The type of phone, which can be 'CELL', 'MAIN', 'HOME', or 'WORK'."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactPhone = v.InferOutput<typeof ContactPhoneSchema>

export const ContactUrlSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        v.picklist(['HOME', 'WORK']),
        v.description("The type of URL, which can be either 'HOME' or 'WORK'."),
        v.metadata({ examples: [null] }),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('The actual URL string associated with the contact.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactUrl = v.InferOutput<typeof ContactUrlSchema>

export const ContactProfileSchema = v.pipe(
  v.object({
    addresses: v.pipe(
      v.array(ContactAddressSchema),
      v.description(
        'An array of addresses associated with the contact, where each address includes type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
      ),
      v.metadata({ examples: [null] }),
    ),
    emails: v.pipe(
      v.array(ContactEmailSchema),
      v.description(
        'An array of email addresses associated with the contact, where each email includes type (e.g., HOME, WORK) and the email address itself.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(ContactNameSchema),
    org: v.optional(ContactOrgSchema),
    phones: v.pipe(
      v.array(ContactPhoneSchema),
      v.description(
        'An array of phone numbers associated with the contact, where each phone number includes type (e.g., CELL, MAIN, HOME, WORK) and the phone number itself.',
      ),
      v.metadata({ examples: [null] }),
    ),
    urls: v.pipe(
      v.array(ContactUrlSchema),
      v.description(
        'An array of URLs associated with the contact, where each URL includes type (e.g., HOME, WORK) and the URL itself.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactProfile = v.InferOutput<typeof ContactProfileSchema>

export const PublicContactSchema = v.pipe(
  v.object({
    contactProfile: ContactProfileSchema,
    type: v.pipe(
      v.optional(v.literal('CONTACT'), 'CONTACT'),
      v.description("A string indicating the type of the object, which is 'CONTACT' by default."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicContact = v.InferOutput<typeof PublicContactSchema>

export const PublicUnsupportedContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('UNSUPPORTED_CONTENT'), 'UNSUPPORTED_CONTENT'),
      v.description(
        "A string indicating the type of content. The default value is 'UNSUPPORTED_CONTENT', and it must be 'UNSUPPORTED_CONTENT'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicUnsupportedContent = v.InferOutput<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = v.pipe(
  v.object({
    fileId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the ID of a file associated with the message header, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the text content of the message header.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('MESSAGE_HEADER'), 'MESSAGE_HEADER'),
      v.description(
        "A string indicating the type of the message header. The default and only valid value is 'MESSAGE_HEADER'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicMessageHeader = v.InferOutput<typeof PublicMessageHeaderSchema>

export const QuickReplySchema = v.pipe(
  v.object({
    label: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable label for the quick reply, displayed to the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The actual content or data of the quick reply, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    valueType: v.pipe(
      v.picklist(['TEXT', 'URL']),
      v.description("Indicates the type of the value, which can be either 'TEXT' or 'URL'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type QuickReply = v.InferOutput<typeof QuickReplySchema>

export const PublicQuickRepliesSchema = v.pipe(
  v.object({
    allowMultiSelect: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the user can select multiple quick replies at once.',
      ),
      v.metadata({ examples: [null] }),
    ),
    allowUserInput: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
      ),
      v.metadata({ examples: [null] }),
    ),
    quickReplies: v.pipe(
      v.array(QuickReplySchema),
      v.description(
        'An array of QuickReply objects, each representing a single quick reply option available to the user.',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('QUICK_REPLIES'), 'QUICK_REPLIES'),
      v.description(
        "A string indicating the type of the component, with a default value of 'QUICK_REPLIES'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicQuickReplies = v.InferOutput<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = v.pipe(
  v.object({
    contentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the ID of the content associated with the template. This is a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    crmObjectIds: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object that maps CRM object names to their respective IDs, where each ID is a 64-bit integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
    mappedTemplateId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    parameters: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs where each key is a parameter name and each value is a string representing the parameter value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    rootMicId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the root MIC ID associated with the template. This is a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('WHATSAPP_TEMPLATE_METADATA'), 'WHATSAPP_TEMPLATE_METADATA'),
      v.description(
        "A string representing the type of the metadata, which is always 'WHATSAPP_TEMPLATE_METADATA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicWhatsAppTemplateMetadata = v.InferOutput<
  typeof PublicWhatsAppTemplateMetadataSchema
>

export const SocialMetadataSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for the media.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    mediaTitle: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    mediaType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The type of media represented, such as 'PHOTO', 'VIDEO', 'CAROUSEL', etc. This is a required field.",
      ),
      v.metadata({ examples: [null] }),
    ),
    mediaUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL where the media can be accessed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    mediaUrlString: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL of the media.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    thumbnailUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL of the thumbnail image for the media.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SocialMetadata = v.InferOutput<typeof SocialMetadataSchema>

export const PublicSocialMetadataAttachmentSchema = v.pipe(
  v.object({
    socialMetadata: SocialMetadataSchema,
    type: v.pipe(
      v.optional(v.literal('SOCIAL_MEDIA_METADATA'), 'SOCIAL_MEDIA_METADATA'),
      v.description(
        "A string indicating the type of metadata, which is always 'SOCIAL_MEDIA_METADATA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSocialMetadataAttachment = v.InferOutput<
  typeof PublicSocialMetadataAttachmentSchema
>

export const PublicClientSchema = v.pipe(
  v.object({
    clientType: v.pipe(
      v.picklist(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN']),
      v.description(
        "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    integrationAppId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An optional identifier for the integration application associated with the client. It is an integer value.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicClient = v.InferOutput<typeof PublicClientSchema>

export const PublicDeliveryIdentifierSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist([
        'CHANNEL_SPECIFIC_OPAQUE_ID',
        'HS_EMAIL_ADDRESS',
        'HS_PHONE_NUMBER',
        'HS_SHORT_CODE',
      ]),
      v.description(
        "A string indicating the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'A string representing the actual value of the delivery identifier, such as an email address or phone number.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicDeliveryIdentifier = v.InferOutput<typeof PublicDeliveryIdentifierSchema>

export const PublicRecipientSchema = v.pipe(
  v.object({
    actorId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the actor, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the recipient, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    recipientField: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing a specific field related to the recipient.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicRecipient = v.InferOutput<typeof PublicRecipientSchema>

export const PublicSenderSchema = v.pipe(
  v.partial(
    v.object({
      actorId: v.pipe(
        v.string(),
        v.description('The unique identifier for the sender, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      deliveryIdentifier: PublicDeliveryIdentifierSchema,
      name: v.pipe(
        v.string(),
        v.description('The name of the sender, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      senderField: v.pipe(
        v.string(),
        v.description('A string field associated with the sender, purpose unspecified.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicSender = v.InferOutput<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = v.pipe(
  v.object({
    errorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string containing a description of the error encountered during message processing.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    errorMessageTokens: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicMessageFailureDetails = v.InferOutput<typeof PublicMessageFailureDetailsSchema>

export const PublicMessageStatusSchema = v.pipe(
  v.object({
    failureDetails: v.optional(PublicMessageFailureDetailsSchema),
    statusType: v.pipe(
      v.picklist(['FAILED', 'READ', 'RECEIVED', 'SENT']),
      v.description(
        "The type of status for the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicMessageStatus = v.InferOutput<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this message is archived.'),
      v.metadata({ examples: [null] }),
    ),
    attachments: v.pipe(
      v.array(
        v.pipe(
          v.union([
            PublicFileSchema,
            PublicLocationSchema,
            PublicContactSchema,
            PublicUnsupportedContentSchema,
            PublicMessageHeaderSchema,
            PublicQuickRepliesSchema,
            PublicWhatsAppTemplateMetadataSchema,
            PublicSocialMetadataAttachmentSchema,
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of attachments included with this message, which can be of various types such as files, locations, or social media metadata.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountId: v.pipe(
      v.string(),
      v.description('The identifier of the channel account associated with this message.'),
      v.metadata({ examples: [null] }),
    ),
    channelId: v.pipe(
      v.string(),
      v.description('The identifier of the channel through which this message was sent.'),
      v.metadata({ examples: [null] }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description('The identifier of the conversation thread to which this message belongs.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this message was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the actor who created this message.'),
      v.metadata({ examples: [null] }),
    ),
    direction: v.pipe(
      v.picklist(['INCOMING', 'OUTGOING']),
      v.description(
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this message.'),
      v.metadata({ examples: [null] }),
    ),
    inReplyToId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier of the message to which this message is a reply, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description(
        'An array of recipients of this message, each represented as a PublicRecipient object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description('The rich text content of the message, which may include formatting.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description(
        'An array of senders involved in this message, each represented as a PublicSender object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    status: v.optional(PublicMessageStatusSchema),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('The subject of the message, if applicable.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('The plain text content of the message.'),
      v.metadata({ examples: [null] }),
    ),
    truncationStatus: v.pipe(
      v.picklist(['NOT_TRUNCATED', 'TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY']),
      v.description(
        "Indicates the truncation status of the message content, with possible values being 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', or 'TRUNCATED'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('MESSAGE'), 'MESSAGE'),
      v.description("The type of the message, which is always 'MESSAGE'."),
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
        v.description('The date and time when this message was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicConversationsMessage = v.InferOutput<typeof PublicConversationsMessageSchema>

export const PublicCommentSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the comment is archived.'),
      v.metadata({ examples: [null] }),
    ),
    attachments: v.pipe(
      v.array(
        v.pipe(
          v.union([
            PublicFileSchema,
            PublicLocationSchema,
            PublicContactSchema,
            PublicUnsupportedContentSchema,
            PublicMessageHeaderSchema,
            PublicQuickRepliesSchema,
            PublicWhatsAppTemplateMetadataSchema,
            PublicSocialMetadataAttachmentSchema,
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of attachments associated with the comment, which can include files, locations, contacts, and other types of content.',
      ),
      v.metadata({ examples: [null] }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the conversation thread to which this comment belongs.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the comment was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the user who created the comment.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the comment.'),
      v.metadata({ examples: [null] }),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description(
        'An array of recipients associated with the comment, each represented by a PublicRecipient object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    richText: v.pipe(
      v.string(),
      v.description('The rich text content of the comment, which may include formatting.'),
      v.metadata({ examples: [null] }),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description(
        'An array of senders associated with the comment, each represented by a PublicSender object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    text: v.pipe(
      v.string(),
      v.description('The plain text content of the comment.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('COMMENT'), 'COMMENT'),
      v.description("The type of the message, which is always 'COMMENT' for this component."),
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
        v.description('The date and time when the comment was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicComment = v.InferOutput<typeof PublicCommentSchema>

export const PublicWelcomeMessageSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this welcome message is archived.'),
      v.metadata({ examples: [null] }),
    ),
    channelAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the channel account associated with this welcome message.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the channel through which this welcome message is sent.',
      ),
      v.metadata({ examples: [null] }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the conversation thread to which this welcome message belongs.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this welcome message was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the user or system that created this welcome message.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this welcome message.'),
      v.metadata({ examples: [null] }),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description('An array of objects representing the recipients of this welcome message.'),
      v.metadata({ examples: [null] }),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The rich text content of the welcome message, which may include formatting.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description('An array of objects representing the senders of this welcome message.'),
      v.metadata({ examples: [null] }),
    ),
    text: v.pipe(
      v.string(),
      v.description('The plain text content of the welcome message.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('WELCOME_MESSAGE'), 'WELCOME_MESSAGE'),
      v.description(
        "A string indicating the type of message, which is 'WELCOME_MESSAGE' by default.",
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
        v.description(
          'The date and time when this welcome message was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicWelcomeMessage = v.InferOutput<typeof PublicWelcomeMessageSchema>

export const PublicAssignmentMessageSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this message is archived.'),
      v.metadata({ examples: [null] }),
    ),
    assignedFrom: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the actor from whom the conversation was assigned.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    assignedTo: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the actor to whom the conversation is assigned.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the conversation thread associated with this message.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this message was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the actor who created this message.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this assignment message.'),
      v.metadata({ examples: [null] }),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description(
        'An array of recipients involved in this message, each represented by a PublicRecipient object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description(
        'An array of senders involved in this message, each represented by a PublicSender object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('ASSIGNMENT'), 'ASSIGNMENT'),
      v.description("The type of message, which is 'ASSIGNMENT'."),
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
        v.description('The date and time when this message was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssignmentMessage = v.InferOutput<typeof PublicAssignmentMessageSchema>

export const PublicThreadStatusChangeSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this status change has been archived.'),
      v.metadata({ examples: [null] }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the conversation thread whose status is being changed.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this status change was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the user or system that created this status change.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this status change.'),
      v.metadata({ examples: [null] }),
    ),
    newStatus: v.pipe(
      v.picklist(['CLOSED', 'OPEN']),
      v.description(
        "A string representing the new status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description(
        'An array of objects representing the recipients involved in this status change.',
      ),
      v.metadata({ examples: [null] }),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description('An array of objects representing the senders involved in this status change.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('THREAD_STATUS_CHANGE'), 'THREAD_STATUS_CHANGE'),
      v.description("A string indicating the type of change. Defaults to 'THREAD_STATUS_CHANGE'."),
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
        v.description(
          'The date and time when this status change was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicThreadStatusChange = v.InferOutput<typeof PublicThreadStatusChangeSchema>

export const PublicThreadInboxChangeSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this inbox change event has been archived.'),
      v.metadata({ examples: [null] }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the conversation thread associated with this inbox change.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this inbox change was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the user or system that created this inbox change.'),
      v.metadata({ examples: [null] }),
    ),
    fromInboxId: v.pipe(
      v.string(),
      v.description('The unique identifier of the inbox from which the thread is moved.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this inbox change event.'),
      v.metadata({ examples: [null] }),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description(
        'An array of objects representing the recipients involved in the conversation thread.',
      ),
      v.metadata({ examples: [null] }),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description(
        'An array of objects representing the senders involved in the conversation thread.',
      ),
      v.metadata({ examples: [null] }),
    ),
    toInboxId: v.pipe(
      v.string(),
      v.description('The unique identifier of the inbox to which the thread is moved.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('THREAD_INBOX_CHANGE'), 'THREAD_INBOX_CHANGE'),
      v.description("A string indicating the type of change, which is 'THREAD_INBOX_CHANGE'."),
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
        v.description(
          'The date and time when this inbox change was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicThreadInboxChange = v.InferOutput<typeof PublicThreadInboxChangeSchema>

export const CollectionResponsePublicMessageForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(
        v.pipe(
          v.union([
            PublicConversationsMessageSchema,
            PublicCommentSchema,
            PublicWelcomeMessageSchema,
            PublicAssignmentMessageSchema,
            PublicThreadStatusChangeSchema,
            PublicThreadInboxChangeSchema,
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of public messages, which can include various types such as conversations messages, comments, welcome messages, assignment messages, thread status changes, and thread inbox changes.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicMessageForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicMessageForwardPagingSchema
>

export const PublicThreadAssociationsSchema = v.pipe(
  v.partial(
    v.object({
      associatedTicketId: v.pipe(
        v.string(),
        v.description('The unique identifier for the associated ticket, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicThreadAssociations = v.InferOutput<typeof PublicThreadAssociationsSchema>

export const PublicThreadSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the thread is archived.'),
      v.metadata({ examples: [null] }),
    ),
    assignedTo: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the user to whom the thread is assigned.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    associatedContactId: v.pipe(
      v.string(),
      v.description('The identifier of the contact associated with the thread.'),
      v.metadata({ examples: [null] }),
    ),
    closedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the thread was closed, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the thread was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the conversation thread.'),
      v.metadata({ examples: [null] }),
    ),
    inboxId: v.pipe(
      v.string(),
      v.description('The identifier of the inbox where the thread is located.'),
      v.metadata({ examples: [null] }),
    ),
    latestMessageReceivedTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the latest message was received, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    latestMessageSentTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the latest message was sent, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    latestMessageTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of the latest message in the thread, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    originalChannelAccountId: v.pipe(
      v.string(),
      v.description('The identifier of the original channel account associated with the thread.'),
      v.metadata({ examples: [null] }),
    ),
    originalChannelId: v.pipe(
      v.string(),
      v.description('The identifier of the original channel where the thread was initiated.'),
      v.metadata({ examples: [null] }),
    ),
    spam: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the thread is marked as spam.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CLOSED', 'OPEN']),
      v.description("The current status of the thread. Valid values include 'OPEN' and 'CLOSED'."),
      v.metadata({ examples: [null] }),
    ),
    threadAssociations: v.optional(PublicThreadAssociationsSchema),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicThread = v.InferOutput<typeof PublicThreadSchema>

export const CollectionResponsePublicThreadForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicThreadSchema),
      v.description(
        'An array of PublicThread objects, representing the individual threads in the collection.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicThreadForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicThreadForwardPagingSchema
>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description(
        'A string token used to identify the position before the current page in the pagination sequence.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that links to the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const PublicChannelSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the channel, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the channel, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannel = v.InferOutput<typeof PublicChannelSchema>

export const CollectionResponseWithTotalPublicChannelSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicChannelSchema),
      v.description(
        'An array containing the public channel objects. Each item in the array is a reference to a PublicChannel schema.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of public channels available. It is an integer value.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicChannel = v.InferOutput<
  typeof CollectionResponseWithTotalPublicChannelSchema
>

export const PublicChannelAccountSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is currently active.'),
      v.metadata({ examples: [null] }),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the channel account was archived, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    authorized: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is authorized.'),
      v.metadata({ examples: [null] }),
    ),
    channelId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the channel associated with this account, represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the channel account was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the channel account, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    inboxId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the inbox associated with this channel account, represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the channel account, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelAccount = v.InferOutput<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicChannelAccountSchema),
      v.description(
        'An array of public channel account objects, each containing details about a specific channel account.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The total number of public channel accounts available. It is an integer value.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicChannelAccount = v.InferOutput<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicInboxSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the inbox is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the inbox was archived, in ISO 8601 format. This property is optional.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the inbox was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the inbox. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the inbox. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.picklist(['HELP_DESK', 'INBOX']),
      v.description("The type of the inbox, which can be either 'INBOX' or 'HELP_DESK'."),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the inbox was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicInbox = v.InferOutput<typeof PublicInboxSchema>

export const CollectionResponseWithTotalPublicInboxSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicInboxSchema),
      v.description(
        'An array of public inbox objects, each representing a single inbox with its details.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of public inboxes available. It is an integer value.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicInbox = v.InferOutput<
  typeof CollectionResponseWithTotalPublicInboxSchema
>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category, represented as a string.'),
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
        v.description(
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        ),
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
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'Further information about the error, represented as an array of ErrorDetail objects.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. It is an object with string properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A specific category that contains more specific detail about the error. It is a string.',
        ),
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

export const PublicFileEggSchema = v.pipe(
  v.object({
    fileId: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier of the file.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('FILE'), 'FILE'),
      v.description("A string indicating the type of the component, which is always 'FILE'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicFileEgg = v.InferOutput<typeof PublicFileEggSchema>

export const PublicQuickRepliesEggSchema = v.pipe(
  v.object({
    quickReplies: v.pipe(
      v.array(QuickReplySchema),
      v.description(
        'An array of QuickReply objects, each representing an individual quick reply option available to the user.',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('QUICK_REPLIES'), 'QUICK_REPLIES'),
      v.description("A string indicating the type of the component, which is 'QUICK_REPLIES'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicQuickRepliesEgg = v.InferOutput<typeof PublicQuickRepliesEggSchema>

export const PublicSocialMediaEggSchema = v.pipe(
  v.object({
    socialMetadata: SocialMetadataSchema,
    type: v.pipe(
      v.optional(v.literal('SOCIAL_MEDIA_METADATA'), 'SOCIAL_MEDIA_METADATA'),
      v.description(
        "A string that specifies the type of the component. The default value is 'SOCIAL_MEDIA_METADATA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSocialMediaEgg = v.InferOutput<typeof PublicSocialMediaEggSchema>

export const PublicCommentEggSchema = v.pipe(
  v.object({
    attachments: v.pipe(
      v.array(
        v.pipe(
          v.union([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of attachments associated with the comment. Each attachment can be a file, quick reply, or social media metadata.',
      ),
      v.metadata({ examples: [null] }),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string containing the rich text content of the comment, allowing for formatting.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('A string containing the plain text content of the comment.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('COMMENT'), 'COMMENT'),
      v.description("A string indicating the type of the object, which is 'COMMENT' by default."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCommentEgg = v.InferOutput<typeof PublicCommentEggSchema>

export const PublicRecipientEggSchema = v.pipe(
  v.object({
    actorId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the actor, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
    deliveryIdentifiers: v.pipe(
      v.array(PublicDeliveryIdentifierSchema),
      v.description(
        'An array of delivery identifiers, each represented by a PublicDeliveryIdentifier object, used to specify the methods or channels through which the recipient can receive messages.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the recipient, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    recipientField: v.optional(
      v.pipe(
        v.string(),
        v.description('A field associated with the recipient, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicRecipientEgg = v.InferOutput<typeof PublicRecipientEggSchema>

export const PublicConversationsMessageEggSchema = v.pipe(
  v.object({
    attachments: v.pipe(
      v.array(
        v.pipe(
          v.union([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of attachments associated with the message. Each attachment can be a file, quick reply, or social media metadata.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier of the channel account used to send the message.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier of the channel through which the message is sent.',
      ),
      v.metadata({ examples: [null] }),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientEggSchema),
      v.description(
        'An array of recipient objects representing the intended recipients of the message.',
      ),
      v.metadata({ examples: [null] }),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the rich text content of the message.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    senderActorId: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier of the sender actor.'),
      v.metadata({ examples: [null] }),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the subject of the message.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('A string containing the plain text content of the message.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('MESSAGE'), 'MESSAGE'),
      v.description("A string indicating the type of message. The default value is 'MESSAGE'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicConversationsMessageEgg = v.InferOutput<
  typeof PublicConversationsMessageEggSchema
>

export const PublicMessageSchema = v.pipe(
  v.union([
    PublicConversationsMessageSchema,
    PublicCommentSchema,
    PublicWelcomeMessageSchema,
    PublicAssignmentMessageSchema,
    PublicThreadStatusChangeSchema,
    PublicThreadInboxChangeSchema,
  ]),
  v.metadata({ examples: [null] }),
)

export type PublicMessage = v.InferOutput<typeof PublicMessageSchema>

export const PublicMessageContentSchema = v.pipe(
  v.partial(
    v.object({
      richText: v.pipe(
        v.string(),
        v.description(
          'A string representing the rich text content of the message, which may include formatting and other rich text features.',
        ),
        v.metadata({ examples: [null] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('A string representing the plain text content of the message.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicMessageContent = v.InferOutput<typeof PublicMessageContentSchema>

export const PublicMessageEggSchema = v.pipe(
  v.union([PublicConversationsMessageEggSchema, PublicCommentEggSchema]),
  v.metadata({ examples: [null] }),
)

export type PublicMessageEgg = v.InferOutput<typeof PublicMessageEggSchema>

export const PublicThreadAssignRequestSchema = v.pipe(
  v.object({
    actorId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicThreadAssignRequest = v.InferOutput<typeof PublicThreadAssignRequestSchema>

export const PublicThreadUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      archived: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the thread is archived.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CLOSED', 'OPEN']),
        v.description(
          "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicThreadUpdateRequest = v.InferOutput<typeof PublicThreadUpdateRequestSchema>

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
  query: v.partial(v.object({ property: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  json: BatchInputStringSchema,
  response: v.union([BatchResponsePublicActorSchema, BatchResponsePublicActorWithErrorsSchema]),
})

export const getConversationsConversations202609ActorsActorIdHandler = defineHandler({
  param: v.object({ actorId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(v.object({ property: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  response: PublicActorSchema,
})

export const getConversationsConversations202609ChannelAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      channelId: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultPageLength: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      inboxId: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalPublicChannelAccountSchema,
})

export const getConversationsConversations202609ChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: v.object({
      channelAccountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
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
    response: PublicChannelAccountSchema,
  })

export const getConversationsConversations202609ChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      defaultPageLength: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalPublicChannelSchema,
})

export const getConversationsConversations202609ChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PublicChannelSchema,
})

export const getConversationsConversations202609InboxesHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultPageLength: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalPublicInboxSchema,
})

export const getConversationsConversations202609InboxesInboxIdHandler = defineHandler({
  param: v.object({
    inboxId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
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
  response: PublicInboxSchema,
})

export const getConversationsConversations202609ThreadsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      associatedContactId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      associatedTicketId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      association: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.literal('TICKET'), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      inboxId: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      latestMessageTimestampAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(v.string(), v.metadata({ examples: [null] })),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      threadStatus: v.pipe(v.picklist(['CLOSED', 'OPEN']), v.metadata({ examples: [null] })),
    }),
  ),
  response: CollectionResponsePublicThreadForwardPagingSchema,
})

export const getConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      association: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.literal('TICKET'), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  response: PublicThreadSchema,
})

export const deleteConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const patchConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  json: PublicThreadUpdateRequestSchema,
  response: PublicThreadSchema,
})

export const putConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PublicThreadAssignRequestSchema,
  response: PublicThreadSchema,
})

export const deleteConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const getConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(v.string(), v.metadata({ examples: [null] })),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePublicMessageForwardPagingSchema,
})

export const postConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: v.object({
    threadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PublicMessageEggSchema,
  response: PublicMessageSchema,
})

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdHandler =
  defineHandler({
    param: v.object({
      messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      threadId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    query: v.partial(v.object({ property: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    response: PublicMessageSchema,
  })

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentHandler =
  defineHandler({
    param: v.object({
      messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      threadId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    query: v.partial(v.object({ property: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    response: PublicMessageContentSchema,
  })
