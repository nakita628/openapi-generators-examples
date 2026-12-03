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

export const AgentActorSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({
        description: 'A string representing the URL to the avatar image of the agent.',
        examples: [null],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'A string containing the email address of the agent.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A string that uniquely identifies the agent actor.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the agent.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('AGENT', {
        description:
          "A string representing the type of actor, which is always 'AGENT' for this component.",
        examples: [null],
        default: 'AGENT',
      }),
    ),
  },
  { ref: 'AgentActor', examples: [null] },
)

export type AgentActor = Static<typeof AgentActorSchema>

export const BatchInputStringSchema = Type.Object(
  {
    inputs: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings that are required for the batch operation. Each item in the array is a string.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputString', examples: [null] },
)

export type BatchInputString = Static<typeof BatchInputStringSchema>

export const BotActorSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({
        description: 'A string representing the URL of the avatar image for the bot actor.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A string representing the unique identifier for the bot actor.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the bot actor.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('BOT', {
        description:
          "A string indicating the type of actor, which is always 'BOT' for this component.",
        examples: [null],
        default: 'BOT',
      }),
    ),
  },
  { ref: 'BotActor', examples: [null] },
)

export type BotActor = Static<typeof BotActorSchema>

export const IntegratorActorSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({
        description:
          'A string containing the URL or identifier for the avatar image of the integrator actor.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A string that uniquely identifies the integrator actor.',
      examples: [null],
    }),
    name: Type.String({
      description: 'A string representing the name of the integrator actor.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('INTEGRATOR', {
        description:
          "A string representing the type of actor, with the default value 'INTEGRATOR'.",
        examples: [null],
        default: 'INTEGRATOR',
      }),
    ),
  },
  { ref: 'IntegratorActor', examples: [null] },
)

export type IntegratorActor = Static<typeof IntegratorActorSchema>

export const SystemActorSchema = Type.Object(
  {
    id: Type.String({
      description: 'A string that uniquely identifies the system actor.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('SYSTEM', {
        description:
          "A string that specifies the type of actor, which is 'SYSTEM' for this component.",
        examples: [null],
        default: 'SYSTEM',
      }),
    ),
  },
  { ref: 'SystemActor', examples: [null] },
)

export type SystemActor = Static<typeof SystemActorSchema>

export const VisitorActorSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({
        description: "A string representing the URL of the visitor's avatar image.",
        examples: [null],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'A string containing the email address of the visitor.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A string representing the unique identifier for the visitor actor.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string containing the name of the visitor.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('VISITOR', {
        description:
          "A string indicating the type of actor, which is 'VISITOR' for this component.",
        examples: [null],
        default: 'VISITOR',
      }),
    ),
  },
  { ref: 'VisitorActor', examples: [null] },
)

export type VisitorActor = Static<typeof VisitorActorSchema>

export const EmailActorSchema = Type.Object(
  {
    email: Type.String({
      description: 'A string containing the email address associated with the actor.',
      examples: [null],
    }),
    id: Type.String({
      description: 'A string that uniquely identifies the email actor.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('EMAIL', {
        description: "A string representing the type of actor, which defaults to 'EMAIL'.",
        examples: [null],
        default: 'EMAIL',
      }),
    ),
  },
  { ref: 'EmailActor', examples: [null] },
)

export type EmailActor = Static<typeof EmailActorSchema>

export const LlmActorSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({
        description: 'A string representing the URL of the avatar image for the LLM actor.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A unique identifier for the LLM actor, represented as a string.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'The name of the LLM actor, represented as a string.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('LLM', {
        description:
          "A string indicating the type of actor, which is always 'LLM' for this component.",
        examples: [null],
        default: 'LLM',
      }),
    ),
  },
  { ref: 'LlmActor', examples: [null] },
)

export type LlmActor = Static<typeof LlmActorSchema>

export const PublicActorSchema = Type.Union(
  [
    AgentActorSchema,
    BotActorSchema,
    IntegratorActorSchema,
    SystemActorSchema,
    VisitorActorSchema,
    EmailActorSchema,
    LlmActorSchema,
  ],
  { ref: 'PublicActor', examples: [null] },
)

export type PublicActor = Static<typeof PublicActorSchema>

export const BatchResponsePublicActorSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to their corresponding URIs, which may provide additional information or resources related to the batch operation.',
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
    results: Type.Array(PublicActorSchema, {
      description:
        'An array of PublicActor objects representing the results of the batch operation.',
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
  { ref: 'BatchResponsePublicActor', examples: [null] },
)

export type BatchResponsePublicActor = Static<typeof BatchResponsePublicActorSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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
        'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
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
      description: 'A string indicating the category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, with properties as arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description:
        'An array of ErrorDetail objects, providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier for the error.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs with documentation about the error or recommended remediation steps.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing the error message.',
      examples: [null],
    }),
    status: Type.String({ description: 'The status of the error as a string.', examples: [null] }),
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
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponsePublicActorWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing key-value pairs of link names to their associated URIs.',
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
    results: Type.Array(PublicActorSchema, {
      description:
        'An array of PublicActor objects representing the results of the batch operation.',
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
  { ref: 'BatchResponsePublicActorWithErrors', examples: [null] },
)

export type BatchResponsePublicActorWithErrors = Static<
  typeof BatchResponsePublicActorWithErrorsSchema
>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A string token used to fetch the next set of results in a paginated response.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string containing the URL link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const PublicFileSchema = Type.Object(
  {
    fileId: Type.String({
      description: 'A string representing the unique identifier for the file.',
      examples: [null],
    }),
    fileUsageType: Type.Union(
      [
        Type.Literal('AUDIO'),
        Type.Literal('IMAGE'),
        Type.Literal('OTHER'),
        Type.Literal('STICKER'),
        Type.Literal('VOICE_RECORDING'),
      ],
      {
        description:
          "A string indicating the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
        examples: [null],
      },
    ),
    name: Type.Optional(
      Type.String({ description: 'A string representing the name of the file.', examples: [null] }),
    ),
    type: Type.Optional(
      Type.Literal('FILE', {
        description: "A string indicating the type of the object, which is 'FILE' by default.",
        examples: [null],
        default: 'FILE',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A string representing the URL where the file can be accessed.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicFile', examples: [null] },
)

export type PublicFile = Static<typeof PublicFileSchema>

export const PublicLocationSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'A string providing the address of the location.',
        examples: [null],
      }),
    ),
    latitude: Type.Number({
      description: 'A number indicating the latitude of the location.',
      examples: [null],
    }),
    longitude: Type.Number({
      description: 'A number indicating the longitude of the location.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the location.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('LOCATION', {
        description:
          "A string representing the type of the component, which is 'LOCATION' by default.",
        examples: [null],
        default: 'LOCATION',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A string containing a URL associated with the location.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicLocation', examples: [null] },
)

export type PublicLocation = Static<typeof PublicLocationSchema>

export const ContactAddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description:
          'The city where the contact is located. It is a string representing the city name.',
        examples: [null],
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'The country where the contact is located. It is a string representing the country name.',
        examples: [null],
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'The code representing the country of the contact. It is a string, typically an ISO 3166-1 alpha-2 country code.',
        examples: [null],
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'The state or region where the contact is located. It is a string representing the state or region name.',
        examples: [null],
      }),
    ),
    street: Type.Optional(
      Type.String({
        description:
          'The street address of the contact. It is a string representing the street name and number.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], {
        description: "The type of address, indicating whether it is a 'HOME' or 'WORK' address.",
        examples: [null],
      }),
    ),
    zip: Type.Optional(
      Type.String({
        description:
          "The postal code for the contact's address. It is a string representing the ZIP or postal code.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactAddress', examples: [null] },
)

export type ContactAddress = Static<typeof ContactAddressSchema>

export const ContactEmailSchema = Type.Object(
  {
    email: Type.String({
      description: 'The email address of the contact. This is a required field.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], {
        description: "The type of email address, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactEmail', examples: [null] },
)

export type ContactEmail = Static<typeof ContactEmailSchema>

export const ContactNameSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({
        description: 'A string representing the first name of the contact.',
        examples: [null],
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: 'A string representing the last name of the contact.',
        examples: [null],
      }),
    ),
    middleName: Type.Optional(
      Type.String({
        description: 'An optional string representing the middle name of the contact.',
        examples: [null],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          "An optional string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
        examples: [null],
      }),
    ),
    suffix: Type.Optional(
      Type.String({
        description:
          "An optional string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactName', examples: [null] },
)

export type ContactName = Static<typeof ContactNameSchema>

export const ContactOrgSchema = Type.Object(
  {
    company: Type.Optional(
      Type.String({
        description: 'The name of the company the contact is associated with.',
        examples: [null],
      }),
    ),
    department: Type.Optional(
      Type.String({
        description: 'The department within the company where the contact works.',
        examples: [null],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The professional title or position held by the contact within the company.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactOrg', examples: [null] },
)

export type ContactOrg = Static<typeof ContactOrgSchema>

export const ContactPhoneSchema = Type.Object(
  {
    phone: Type.String({
      description: 'The phone number associated with the contact. This is a required field.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('CELL'), Type.Literal('HOME'), Type.Literal('MAIN'), Type.Literal('WORK')],
        {
          description: "The type of phone, which can be 'CELL', 'MAIN', 'HOME', or 'WORK'.",
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'ContactPhone', examples: [null] },
)

export type ContactPhone = Static<typeof ContactPhoneSchema>

export const ContactUrlSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], {
        description: "The type of URL, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      }),
    ),
    url: Type.String({
      description: 'The actual URL string associated with the contact.',
      examples: [null],
    }),
  },
  { ref: 'ContactUrl', examples: [null] },
)

export type ContactUrl = Static<typeof ContactUrlSchema>

export const ContactProfileSchema = Type.Object(
  {
    addresses: Type.Array(ContactAddressSchema, {
      description:
        'An array of addresses associated with the contact, where each address includes type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
      examples: [null],
    }),
    emails: Type.Array(ContactEmailSchema, {
      description:
        'An array of email addresses associated with the contact, where each email includes type (e.g., HOME, WORK) and the email address itself.',
      examples: [null],
    }),
    name: Type.Optional(ContactNameSchema),
    org: Type.Optional(ContactOrgSchema),
    phones: Type.Array(ContactPhoneSchema, {
      description:
        'An array of phone numbers associated with the contact, where each phone number includes type (e.g., CELL, MAIN, HOME, WORK) and the phone number itself.',
      examples: [null],
    }),
    urls: Type.Array(ContactUrlSchema, {
      description:
        'An array of URLs associated with the contact, where each URL includes type (e.g., HOME, WORK) and the URL itself.',
      examples: [null],
    }),
  },
  { ref: 'ContactProfile', examples: [null] },
)

export type ContactProfile = Static<typeof ContactProfileSchema>

export const PublicContactSchema = Type.Object(
  {
    contactProfile: ContactProfileSchema,
    type: Type.Optional(
      Type.Literal('CONTACT', {
        description: "A string indicating the type of the object, which is 'CONTACT' by default.",
        examples: [null],
        default: 'CONTACT',
      }),
    ),
  },
  { ref: 'PublicContact', examples: [null] },
)

export type PublicContact = Static<typeof PublicContactSchema>

export const PublicUnsupportedContentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('UNSUPPORTED_CONTENT', {
        description:
          "A string indicating the type of content. The default value is 'UNSUPPORTED_CONTENT', and it must be 'UNSUPPORTED_CONTENT'.",
        examples: [null],
        default: 'UNSUPPORTED_CONTENT',
      }),
    ),
  },
  { ref: 'PublicUnsupportedContent', examples: [null] },
)

export type PublicUnsupportedContent = Static<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the ID of a file associated with the message header, formatted as an int64.',
        examples: [null],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'A string containing the text content of the message header.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('MESSAGE_HEADER', {
        description:
          "A string indicating the type of the message header. The default and only valid value is 'MESSAGE_HEADER'.",
        examples: [null],
        default: 'MESSAGE_HEADER',
      }),
    ),
  },
  { ref: 'PublicMessageHeader', examples: [null] },
)

export type PublicMessageHeader = Static<typeof PublicMessageHeaderSchema>

export const QuickReplySchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({
        description: 'A human-readable label for the quick reply, displayed to the user.',
        examples: [null],
      }),
    ),
    value: Type.String({
      description: 'The actual content or data of the quick reply, represented as a string.',
      examples: [null],
    }),
    valueType: Type.Union([Type.Literal('TEXT'), Type.Literal('URL')], {
      description: "Indicates the type of the value, which can be either 'TEXT' or 'URL'.",
      examples: [null],
    }),
  },
  { ref: 'QuickReply', examples: [null] },
)

export type QuickReply = Static<typeof QuickReplySchema>

export const PublicQuickRepliesSchema = Type.Object(
  {
    allowMultiSelect: Type.Boolean({
      description:
        'A boolean indicating whether the user can select multiple quick replies at once.',
      examples: [null],
    }),
    allowUserInput: Type.Boolean({
      description:
        'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
      examples: [null],
    }),
    quickReplies: Type.Array(QuickReplySchema, {
      description:
        'An array of QuickReply objects, each representing a single quick reply option available to the user.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('QUICK_REPLIES', {
        description:
          "A string indicating the type of the component, with a default value of 'QUICK_REPLIES'.",
        examples: [null],
        default: 'QUICK_REPLIES',
      }),
    ),
  },
  { ref: 'PublicQuickReplies', examples: [null] },
)

export type PublicQuickReplies = Static<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = Type.Object(
  {
    contentId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the ID of the content associated with the template. This is a 64-bit integer.',
        examples: [null],
      }),
    ),
    crmObjectIds: Type.Record(Type.String(), Type.Integer({ examples: [null] }), {
      description:
        'An object that maps CRM object names to their respective IDs, where each ID is a 64-bit integer.',
      examples: [null],
    }),
    mappedTemplateId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        examples: [null],
      }),
    ),
    parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing key-value pairs where each key is a parameter name and each value is a string representing the parameter value.',
      examples: [null],
    }),
    rootMicId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the root MIC ID associated with the template. This is a 64-bit integer.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('WHATSAPP_TEMPLATE_METADATA', {
        description:
          "A string representing the type of the metadata, which is always 'WHATSAPP_TEMPLATE_METADATA'.",
        examples: [null],
        default: 'WHATSAPP_TEMPLATE_METADATA',
      }),
    ),
  },
  { ref: 'PublicWhatsAppTemplateMetadata', examples: [null] },
)

export type PublicWhatsAppTemplateMetadata = Static<typeof PublicWhatsAppTemplateMetadataSchema>

export const SocialMetadataSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the media content.', examples: [null] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier for the media.', examples: [null] }),
    ),
    mediaTitle: Type.Optional(
      Type.String({ description: 'The title of the media content.', examples: [null] }),
    ),
    mediaType: Type.Union(
      [
        Type.Literal('ARTICLE'),
        Type.Literal('AUDIO'),
        Type.Literal('CAROUSEL'),
        Type.Literal('DOCUMENT'),
        Type.Literal('GIF'),
        Type.Literal('LINK'),
        Type.Literal('NONE'),
        Type.Literal('PHOTO'),
        Type.Literal('POLL'),
        Type.Literal('STORY'),
        Type.Literal('VIDEO'),
      ],
      {
        description:
          "The type of media represented, such as 'PHOTO', 'VIDEO', 'CAROUSEL', etc. This is a required field.",
        examples: [null],
      },
    ),
    mediaUrl: Type.Optional(
      Type.String({ description: 'The URL where the media can be accessed.', examples: [null] }),
    ),
    mediaUrlString: Type.Optional(
      Type.String({ description: 'A string representing the URL of the media.', examples: [null] }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({
        description: 'The URL of the thumbnail image for the media.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SocialMetadata', examples: [null] },
)

export type SocialMetadata = Static<typeof SocialMetadataSchema>

export const PublicSocialMetadataAttachmentSchema = Type.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: Type.Optional(
      Type.Literal('SOCIAL_MEDIA_METADATA', {
        description:
          "A string indicating the type of metadata, which is always 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
        default: 'SOCIAL_MEDIA_METADATA',
      }),
    ),
  },
  { ref: 'PublicSocialMetadataAttachment', examples: [null] },
)

export type PublicSocialMetadataAttachment = Static<typeof PublicSocialMetadataAttachmentSchema>

export const PublicClientSchema = Type.Object(
  {
    clientType: Type.Union(
      [
        Type.Literal('HUBSPOT'),
        Type.Literal('INTEGRATION'),
        Type.Literal('SYSTEM'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
        examples: [null],
      },
    ),
    integrationAppId: Type.Optional(
      Type.Integer({
        description:
          'An optional identifier for the integration application associated with the client. It is an integer value.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicClient', examples: [null] },
)

export type PublicClient = Static<typeof PublicClientSchema>

export const PublicDeliveryIdentifierSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('CHANNEL_SPECIFIC_OPAQUE_ID'),
        Type.Literal('HS_EMAIL_ADDRESS'),
        Type.Literal('HS_PHONE_NUMBER'),
        Type.Literal('HS_SHORT_CODE'),
      ],
      {
        description:
          "A string indicating the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
        examples: [null],
      },
    ),
    value: Type.String({
      description:
        'A string representing the actual value of the delivery identifier, such as an email address or phone number.',
      examples: [null],
    }),
  },
  { ref: 'PublicDeliveryIdentifier', examples: [null] },
)

export type PublicDeliveryIdentifier = Static<typeof PublicDeliveryIdentifierSchema>

export const PublicRecipientSchema = Type.Object(
  {
    actorId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the actor, represented as a string.',
        examples: [null],
      }),
    ),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: Type.Optional(
      Type.String({
        description: 'The name of the recipient, represented as a string.',
        examples: [null],
      }),
    ),
    recipientField: Type.Optional(
      Type.String({
        description: 'A string representing a specific field related to the recipient.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicRecipient', examples: [null] },
)

export type PublicRecipient = Static<typeof PublicRecipientSchema>

export const PublicSenderSchema = Type.Object(
  {
    actorId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the sender, represented as a string.',
        examples: [null],
      }),
    ),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    name: Type.Optional(
      Type.String({
        description: 'The name of the sender, represented as a string.',
        examples: [null],
      }),
    ),
    senderField: Type.Optional(
      Type.String({
        description: 'A string field associated with the sender, purpose unspecified.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicSender', examples: [null] },
)

export type PublicSender = Static<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          'A string containing a description of the error encountered during message processing.',
        examples: [null],
      }),
    ),
    errorMessageTokens: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
      examples: [null],
    }),
  },
  { ref: 'PublicMessageFailureDetails', examples: [null] },
)

export type PublicMessageFailureDetails = Static<typeof PublicMessageFailureDetailsSchema>

export const PublicMessageStatusSchema = Type.Object(
  {
    failureDetails: Type.Optional(PublicMessageFailureDetailsSchema),
    statusType: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('READ'),
        Type.Literal('RECEIVED'),
        Type.Literal('SENT'),
      ],
      {
        description:
          "The type of status for the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
        examples: [null],
      },
    ),
  },
  { ref: 'PublicMessageStatus', examples: [null] },
)

export type PublicMessageStatus = Static<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this message is archived.',
      examples: [null],
    }),
    attachments: Type.Array(
      Type.Union(
        [
          PublicFileSchema,
          PublicLocationSchema,
          PublicContactSchema,
          PublicUnsupportedContentSchema,
          PublicMessageHeaderSchema,
          PublicQuickRepliesSchema,
          PublicWhatsAppTemplateMetadataSchema,
          PublicSocialMetadataAttachmentSchema,
        ],
        { examples: [null] },
      ),
      {
        description:
          'An array of attachments included with this message, which can be of various types such as files, locations, or social media metadata.',
        examples: [null],
      },
    ),
    channelAccountId: Type.String({
      description: 'The identifier of the channel account associated with this message.',
      examples: [null],
    }),
    channelId: Type.String({
      description: 'The identifier of the channel through which this message was sent.',
      examples: [null],
    }),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description: 'The identifier of the conversation thread to which this message belongs.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this message was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the actor who created this message.',
      examples: [null],
    }),
    direction: Type.Union([Type.Literal('INCOMING'), Type.Literal('OUTGOING')], {
      description:
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      examples: [null],
    }),
    id: Type.String({ description: 'The unique identifier for this message.', examples: [null] }),
    inReplyToId: Type.Optional(
      Type.String({
        description:
          'The identifier of the message to which this message is a reply, if applicable.',
        examples: [null],
      }),
    ),
    recipients: Type.Array(PublicRecipientSchema, {
      description:
        'An array of recipients of this message, each represented as a PublicRecipient object.',
      examples: [null],
    }),
    richText: Type.Optional(
      Type.String({
        description: 'The rich text content of the message, which may include formatting.',
        examples: [null],
      }),
    ),
    senders: Type.Array(PublicSenderSchema, {
      description:
        'An array of senders involved in this message, each represented as a PublicSender object.',
      examples: [null],
    }),
    status: Type.Optional(PublicMessageStatusSchema),
    subject: Type.Optional(
      Type.String({ description: 'The subject of the message, if applicable.', examples: [null] }),
    ),
    text: Type.String({ description: 'The plain text content of the message.', examples: [null] }),
    truncationStatus: Type.Union(
      [
        Type.Literal('NOT_TRUNCATED'),
        Type.Literal('TRUNCATED'),
        Type.Literal('TRUNCATED_TO_MOST_RECENT_REPLY'),
      ],
      {
        description:
          "Indicates the truncation status of the message content, with possible values being 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', or 'TRUNCATED'.",
        examples: [null],
      },
    ),
    type: Type.Optional(
      Type.Literal('MESSAGE', {
        description: "The type of the message, which is always 'MESSAGE'.",
        examples: [null],
        default: 'MESSAGE',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this message was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicConversationsMessage', examples: [null] },
)

export type PublicConversationsMessage = Static<typeof PublicConversationsMessageSchema>

export const PublicCommentSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether the comment is archived.',
      examples: [null],
    }),
    attachments: Type.Array(
      Type.Union(
        [
          PublicFileSchema,
          PublicLocationSchema,
          PublicContactSchema,
          PublicUnsupportedContentSchema,
          PublicMessageHeaderSchema,
          PublicQuickRepliesSchema,
          PublicWhatsAppTemplateMetadataSchema,
          PublicSocialMetadataAttachmentSchema,
        ],
        { examples: [null] },
      ),
      {
        description:
          'An array of attachments associated with the comment, which can include files, locations, contacts, and other types of content.',
        examples: [null],
      },
    ),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description:
        'The unique identifier of the conversation thread to which this comment belongs.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the comment was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the user who created the comment.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique identifier for the comment.', examples: [null] }),
    recipients: Type.Array(PublicRecipientSchema, {
      description:
        'An array of recipients associated with the comment, each represented by a PublicRecipient object.',
      examples: [null],
    }),
    richText: Type.String({
      description: 'The rich text content of the comment, which may include formatting.',
      examples: [null],
    }),
    senders: Type.Array(PublicSenderSchema, {
      description:
        'An array of senders associated with the comment, each represented by a PublicSender object.',
      examples: [null],
    }),
    text: Type.String({ description: 'The plain text content of the comment.', examples: [null] }),
    type: Type.Optional(
      Type.Literal('COMMENT', {
        description: "The type of the message, which is always 'COMMENT' for this component.",
        examples: [null],
        default: 'COMMENT',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the comment was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicComment', examples: [null] },
)

export type PublicComment = Static<typeof PublicCommentSchema>

export const PublicWelcomeMessageSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this welcome message is archived.',
      examples: [null],
    }),
    channelAccountId: Type.String({
      description:
        'The unique identifier for the channel account associated with this welcome message.',
      examples: [null],
    }),
    channelId: Type.String({
      description:
        'The unique identifier for the channel through which this welcome message is sent.',
      examples: [null],
    }),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description:
        'The unique identifier for the conversation thread to which this welcome message belongs.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this welcome message was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the user or system that created this welcome message.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this welcome message.',
      examples: [null],
    }),
    recipients: Type.Array(PublicRecipientSchema, {
      description: 'An array of objects representing the recipients of this welcome message.',
      examples: [null],
    }),
    richText: Type.Optional(
      Type.String({
        description: 'The rich text content of the welcome message, which may include formatting.',
        examples: [null],
      }),
    ),
    senders: Type.Array(PublicSenderSchema, {
      description: 'An array of objects representing the senders of this welcome message.',
      examples: [null],
    }),
    text: Type.String({
      description: 'The plain text content of the welcome message.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('WELCOME_MESSAGE', {
        description:
          "A string indicating the type of message, which is 'WELCOME_MESSAGE' by default.",
        examples: [null],
        default: 'WELCOME_MESSAGE',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when this welcome message was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicWelcomeMessage', examples: [null] },
)

export type PublicWelcomeMessage = Static<typeof PublicWelcomeMessageSchema>

export const PublicAssignmentMessageSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this message is archived.',
      examples: [null],
    }),
    assignedFrom: Type.Optional(
      Type.String({
        description: 'The identifier of the actor from whom the conversation was assigned.',
        examples: [null],
      }),
    ),
    assignedTo: Type.Optional(
      Type.String({
        description: 'The identifier of the actor to whom the conversation is assigned.',
        examples: [null],
      }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description: 'The unique identifier of the conversation thread associated with this message.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this message was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the actor who created this message.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this assignment message.',
      examples: [null],
    }),
    recipients: Type.Array(PublicRecipientSchema, {
      description:
        'An array of recipients involved in this message, each represented by a PublicRecipient object.',
      examples: [null],
    }),
    senders: Type.Array(PublicSenderSchema, {
      description:
        'An array of senders involved in this message, each represented by a PublicSender object.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ASSIGNMENT', {
        description: "The type of message, which is 'ASSIGNMENT'.",
        examples: [null],
        default: 'ASSIGNMENT',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this message was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicAssignmentMessage', examples: [null] },
)

export type PublicAssignmentMessage = Static<typeof PublicAssignmentMessageSchema>

export const PublicThreadStatusChangeSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this status change has been archived.',
      examples: [null],
    }),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description:
        'The unique identifier of the conversation thread whose status is being changed.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this status change was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the user or system that created this status change.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this status change.',
      examples: [null],
    }),
    newStatus: Type.Union([Type.Literal('CLOSED'), Type.Literal('OPEN')], {
      description:
        "A string representing the new status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
      examples: [null],
    }),
    recipients: Type.Array(PublicRecipientSchema, {
      description:
        'An array of objects representing the recipients involved in this status change.',
      examples: [null],
    }),
    senders: Type.Array(PublicSenderSchema, {
      description: 'An array of objects representing the senders involved in this status change.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('THREAD_STATUS_CHANGE', {
        description: "A string indicating the type of change. Defaults to 'THREAD_STATUS_CHANGE'.",
        examples: [null],
        default: 'THREAD_STATUS_CHANGE',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when this status change was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicThreadStatusChange', examples: [null] },
)

export type PublicThreadStatusChange = Static<typeof PublicThreadStatusChangeSchema>

export const PublicThreadInboxChangeSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this inbox change event has been archived.',
      examples: [null],
    }),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description:
        'The unique identifier for the conversation thread associated with this inbox change.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this inbox change was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the user or system that created this inbox change.',
      examples: [null],
    }),
    fromInboxId: Type.String({
      description: 'The unique identifier of the inbox from which the thread is moved.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this inbox change event.',
      examples: [null],
    }),
    recipients: Type.Array(PublicRecipientSchema, {
      description:
        'An array of objects representing the recipients involved in the conversation thread.',
      examples: [null],
    }),
    senders: Type.Array(PublicSenderSchema, {
      description:
        'An array of objects representing the senders involved in the conversation thread.',
      examples: [null],
    }),
    toInboxId: Type.String({
      description: 'The unique identifier of the inbox to which the thread is moved.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('THREAD_INBOX_CHANGE', {
        description: "A string indicating the type of change, which is 'THREAD_INBOX_CHANGE'.",
        examples: [null],
        default: 'THREAD_INBOX_CHANGE',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when this inbox change was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicThreadInboxChange', examples: [null] },
)

export type PublicThreadInboxChange = Static<typeof PublicThreadInboxChangeSchema>

export const CollectionResponsePublicMessageForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(
      Type.Union(
        [
          PublicConversationsMessageSchema,
          PublicCommentSchema,
          PublicWelcomeMessageSchema,
          PublicAssignmentMessageSchema,
          PublicThreadStatusChangeSchema,
          PublicThreadInboxChangeSchema,
        ],
        { examples: [null] },
      ),
      {
        description:
          'An array of public messages, which can include various types such as conversations messages, comments, welcome messages, assignment messages, thread status changes, and thread inbox changes.',
        examples: [null],
      },
    ),
  },
  { ref: 'CollectionResponsePublicMessageForwardPaging', examples: [null] },
)

export type CollectionResponsePublicMessageForwardPaging = Static<
  typeof CollectionResponsePublicMessageForwardPagingSchema
>

export const PublicThreadAssociationsSchema = Type.Object(
  {
    associatedTicketId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the associated ticket, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicThreadAssociations', examples: [null] },
)

export type PublicThreadAssociations = Static<typeof PublicThreadAssociationsSchema>

export const PublicThreadSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether the thread is archived.',
      examples: [null],
    }),
    assignedTo: Type.Optional(
      Type.String({
        description: 'The identifier of the user to whom the thread is assigned.',
        examples: [null],
      }),
    ),
    associatedContactId: Type.String({
      description: 'The identifier of the contact associated with the thread.',
      examples: [null],
    }),
    closedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the thread was closed, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the thread was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the conversation thread.',
      examples: [null],
    }),
    inboxId: Type.String({
      description: 'The identifier of the inbox where the thread is located.',
      examples: [null],
    }),
    latestMessageReceivedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the latest message was received, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    latestMessageSentTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the latest message was sent, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    latestMessageTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time of the latest message in the thread, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    originalChannelAccountId: Type.String({
      description: 'The identifier of the original channel account associated with the thread.',
      examples: [null],
    }),
    originalChannelId: Type.String({
      description: 'The identifier of the original channel where the thread was initiated.',
      examples: [null],
    }),
    spam: Type.Boolean({
      description: 'A boolean indicating whether the thread is marked as spam.',
      examples: [null],
    }),
    status: Type.Union([Type.Literal('CLOSED'), Type.Literal('OPEN')], {
      description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
      examples: [null],
    }),
    threadAssociations: Type.Optional(PublicThreadAssociationsSchema),
  },
  { ref: 'PublicThread', examples: [null] },
)

export type PublicThread = Static<typeof PublicThreadSchema>

export const CollectionResponsePublicThreadForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicThreadSchema, {
      description:
        'An array of PublicThread objects, representing the individual threads in the collection.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicThreadForwardPaging', examples: [null] },
)

export type CollectionResponsePublicThreadForwardPaging = Static<
  typeof CollectionResponsePublicThreadForwardPagingSchema
>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description:
        'A string token used to identify the position before the current page in the pagination sequence.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that links to the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const PublicChannelSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the channel, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the channel, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicChannel', examples: [null] },
)

export type PublicChannel = Static<typeof PublicChannelSchema>

export const CollectionResponseWithTotalPublicChannelSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicChannelSchema, {
      description:
        'An array containing the public channel objects. Each item in the array is a reference to a PublicChannel schema.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of public channels available. It is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicChannel', examples: [null] },
)

export type CollectionResponseWithTotalPublicChannel = Static<
  typeof CollectionResponseWithTotalPublicChannelSchema
>

export const PublicChannelAccountSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'A boolean indicating whether the channel account is currently active.',
      examples: [null],
    }),
    archived: Type.Boolean({
      description: 'A boolean indicating whether the channel account is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the channel account was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    authorized: Type.Boolean({
      description: 'A boolean indicating whether the channel account is authorized.',
      examples: [null],
    }),
    channelId: Type.String({
      description:
        'The unique identifier for the channel associated with this account, represented as a string.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the channel account was created, in ISO 8601 format.',
      examples: [null],
    }),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    id: Type.String({
      description: 'The unique identifier for the channel account, represented as a string.',
      examples: [null],
    }),
    inboxId: Type.String({
      description:
        'The unique identifier for the inbox associated with this channel account, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the channel account, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicChannelAccount', examples: [null] },
)

export type PublicChannelAccount = Static<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicChannelAccountSchema, {
      description:
        'An array of public channel account objects, each containing details about a specific channel account.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of public channel accounts available. It is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicChannelAccount', examples: [null] },
)

export type CollectionResponseWithTotalPublicChannelAccount = Static<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicInboxSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether the inbox is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the inbox was archived, in ISO 8601 format. This property is optional.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the inbox was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the inbox. It is a string.',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the inbox. It is a string.', examples: [null] }),
    type: Type.Union([Type.Literal('HELP_DESK'), Type.Literal('INBOX')], {
      description: "The type of the inbox, which can be either 'INBOX' or 'HELP_DESK'.",
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the inbox was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicInbox', examples: [null] },
)

export type PublicInbox = Static<typeof PublicInboxSchema>

export const CollectionResponseWithTotalPublicInboxSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicInboxSchema, {
      description:
        'An array of public inbox objects, each representing a single inbox with its details.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of public inboxes available. It is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicInbox', examples: [null] },
)

export type CollectionResponseWithTotalPublicInbox = Static<
  typeof CollectionResponseWithTotalPublicInboxSchema
>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. It is an object with string properties.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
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

export const PublicFileEggSchema = Type.Object(
  {
    fileId: Type.String({
      description: 'A string representing the unique identifier of the file.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('FILE', {
        description: "A string indicating the type of the component, which is always 'FILE'.",
        examples: [null],
        default: 'FILE',
      }),
    ),
  },
  { ref: 'PublicFileEgg', examples: [null] },
)

export type PublicFileEgg = Static<typeof PublicFileEggSchema>

export const PublicQuickRepliesEggSchema = Type.Object(
  {
    quickReplies: Type.Array(QuickReplySchema, {
      description:
        'An array of QuickReply objects, each representing an individual quick reply option available to the user.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('QUICK_REPLIES', {
        description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
        examples: [null],
        default: 'QUICK_REPLIES',
      }),
    ),
  },
  { ref: 'PublicQuickRepliesEgg', examples: [null] },
)

export type PublicQuickRepliesEgg = Static<typeof PublicQuickRepliesEggSchema>

export const PublicSocialMediaEggSchema = Type.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: Type.Optional(
      Type.Literal('SOCIAL_MEDIA_METADATA', {
        description:
          "A string that specifies the type of the component. The default value is 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
        default: 'SOCIAL_MEDIA_METADATA',
      }),
    ),
  },
  { ref: 'PublicSocialMediaEgg', examples: [null] },
)

export type PublicSocialMediaEgg = Static<typeof PublicSocialMediaEggSchema>

export const PublicCommentEggSchema = Type.Object(
  {
    attachments: Type.Array(
      Type.Union([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema], {
        examples: [null],
      }),
      {
        description:
          'An array of attachments associated with the comment. Each attachment can be a file, quick reply, or social media metadata.',
        examples: [null],
      },
    ),
    richText: Type.Optional(
      Type.String({
        description:
          'A string containing the rich text content of the comment, allowing for formatting.',
        examples: [null],
      }),
    ),
    text: Type.String({
      description: 'A string containing the plain text content of the comment.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('COMMENT', {
        description: "A string indicating the type of the object, which is 'COMMENT' by default.",
        examples: [null],
        default: 'COMMENT',
      }),
    ),
  },
  { ref: 'PublicCommentEgg', examples: [null] },
)

export type PublicCommentEgg = Static<typeof PublicCommentEggSchema>

export const PublicRecipientEggSchema = Type.Object(
  {
    actorId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the actor, represented as a string.',
        examples: [null],
      }),
    ),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    deliveryIdentifiers: Type.Array(PublicDeliveryIdentifierSchema, {
      description:
        'An array of delivery identifiers, each represented by a PublicDeliveryIdentifier object, used to specify the methods or channels through which the recipient can receive messages.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'The name of the recipient, represented as a string.',
        examples: [null],
      }),
    ),
    recipientField: Type.Optional(
      Type.String({
        description: 'A field associated with the recipient, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicRecipientEgg', examples: [null] },
)

export type PublicRecipientEgg = Static<typeof PublicRecipientEggSchema>

export const PublicConversationsMessageEggSchema = Type.Object(
  {
    attachments: Type.Array(
      Type.Union([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema], {
        examples: [null],
      }),
      {
        description:
          'An array of attachments associated with the message. Each attachment can be a file, quick reply, or social media metadata.',
        examples: [null],
      },
    ),
    channelAccountId: Type.String({
      description:
        'A string representing the unique identifier of the channel account used to send the message.',
      examples: [null],
    }),
    channelId: Type.String({
      description:
        'A string representing the unique identifier of the channel through which the message is sent.',
      examples: [null],
    }),
    recipients: Type.Array(PublicRecipientEggSchema, {
      description:
        'An array of recipient objects representing the intended recipients of the message.',
      examples: [null],
    }),
    richText: Type.Optional(
      Type.String({
        description: 'A string containing the rich text content of the message.',
        examples: [null],
      }),
    ),
    senderActorId: Type.String({
      description: 'A string representing the unique identifier of the sender actor.',
      examples: [null],
    }),
    subject: Type.Optional(
      Type.String({
        description: 'A string representing the subject of the message.',
        examples: [null],
      }),
    ),
    text: Type.String({
      description: 'A string containing the plain text content of the message.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('MESSAGE', {
        description: "A string indicating the type of message. The default value is 'MESSAGE'.",
        examples: [null],
        default: 'MESSAGE',
      }),
    ),
  },
  { ref: 'PublicConversationsMessageEgg', examples: [null] },
)

export type PublicConversationsMessageEgg = Static<typeof PublicConversationsMessageEggSchema>

export const PublicMessageSchema = Type.Union(
  [
    PublicConversationsMessageSchema,
    PublicCommentSchema,
    PublicWelcomeMessageSchema,
    PublicAssignmentMessageSchema,
    PublicThreadStatusChangeSchema,
    PublicThreadInboxChangeSchema,
  ],
  { ref: 'PublicMessage', examples: [null] },
)

export type PublicMessage = Static<typeof PublicMessageSchema>

export const PublicMessageContentSchema = Type.Object(
  {
    richText: Type.Optional(
      Type.String({
        description:
          'A string representing the rich text content of the message, which may include formatting and other rich text features.',
        examples: [null],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'A string representing the plain text content of the message.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicMessageContent', examples: [null] },
)

export type PublicMessageContent = Static<typeof PublicMessageContentSchema>

export const PublicMessageEggSchema = Type.Union(
  [PublicConversationsMessageEggSchema, PublicCommentEggSchema],
  { ref: 'PublicMessageEgg', examples: [null] },
)

export type PublicMessageEgg = Static<typeof PublicMessageEggSchema>

export const PublicThreadAssignRequestSchema = Type.Object(
  {
    actorId: Type.String({
      description:
        'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
      examples: [null],
    }),
  },
  { ref: 'PublicThreadAssignRequest', examples: [null] },
)

export type PublicThreadAssignRequest = Static<typeof PublicThreadAssignRequestSchema>

export const PublicThreadUpdateRequestSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the thread is archived.',
        examples: [null],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('CLOSED'), Type.Literal('OPEN')], {
        description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicThreadUpdateRequest', examples: [null] },
)

export type PublicThreadUpdateRequest = Static<typeof PublicThreadUpdateRequestSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
