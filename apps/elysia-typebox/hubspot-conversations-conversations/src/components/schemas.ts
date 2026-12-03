import { t } from 'elysia'

export const AgentActorSchema = t.Object(
  {
    avatar: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL to the avatar image of the agent.',
      }),
    ),
    email: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the email address of the agent.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A string that uniquely identifies the agent actor.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the agent.' }),
    ),
    type: t.Literal('AGENT', {
      example: null,
      description:
        "A string representing the type of actor, which is always 'AGENT' for this component.",
      default: 'AGENT',
    }),
  },
  { example: null },
)

export const BatchInputStringSchema = t.Object(
  {
    inputs: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings that are required for the batch operation. Each item in the array is a string.',
    }),
  },
  { example: null },
)

export const BotActorSchema = t.Object(
  {
    avatar: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL of the avatar image for the bot actor.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A string representing the unique identifier for the bot actor.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the bot actor.' }),
    ),
    type: t.Literal('BOT', {
      example: null,
      description:
        "A string indicating the type of actor, which is always 'BOT' for this component.",
      default: 'BOT',
    }),
  },
  { example: null },
)

export const IntegratorActorSchema = t.Object(
  {
    avatar: t.Optional(
      t.String({
        example: null,
        description:
          'A string containing the URL or identifier for the avatar image of the integrator actor.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A string that uniquely identifies the integrator actor.',
    }),
    name: t.String({
      example: null,
      description: 'A string representing the name of the integrator actor.',
    }),
    type: t.Literal('INTEGRATOR', {
      example: null,
      description: "A string representing the type of actor, with the default value 'INTEGRATOR'.",
      default: 'INTEGRATOR',
    }),
  },
  { example: null },
)

export const SystemActorSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'A string that uniquely identifies the system actor.',
    }),
    type: t.Literal('SYSTEM', {
      example: null,
      description:
        "A string that specifies the type of actor, which is 'SYSTEM' for this component.",
      default: 'SYSTEM',
    }),
  },
  { example: null },
)

export const VisitorActorSchema = t.Object(
  {
    avatar: t.Optional(
      t.String({
        example: null,
        description: "A string representing the URL of the visitor's avatar image.",
      }),
    ),
    email: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the email address of the visitor.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A string representing the unique identifier for the visitor actor.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string containing the name of the visitor.' }),
    ),
    type: t.Literal('VISITOR', {
      example: null,
      description: "A string indicating the type of actor, which is 'VISITOR' for this component.",
      default: 'VISITOR',
    }),
  },
  { example: null },
)

export const EmailActorSchema = t.Object(
  {
    email: t.String({
      example: null,
      description: 'A string containing the email address associated with the actor.',
    }),
    id: t.String({
      example: null,
      description: 'A string that uniquely identifies the email actor.',
    }),
    type: t.Literal('EMAIL', {
      example: null,
      description: "A string representing the type of actor, which defaults to 'EMAIL'.",
      default: 'EMAIL',
    }),
  },
  { example: null },
)

export const LlmActorSchema = t.Object(
  {
    avatar: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL of the avatar image for the LLM actor.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A unique identifier for the LLM actor, represented as a string.',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description: 'The name of the LLM actor, represented as a string.',
      }),
    ),
    type: t.Literal('LLM', {
      example: null,
      description:
        "A string indicating the type of actor, which is always 'LLM' for this component.",
      default: 'LLM',
    }),
  },
  { example: null },
)

export const PublicActorSchema = t.Union(
  [
    AgentActorSchema,
    BotActorSchema,
    IntegratorActorSchema,
    SystemActorSchema,
    VisitorActorSchema,
    EmailActorSchema,
    LlmActorSchema,
  ],
  { example: null },
)

export const BatchResponsePublicActorSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to their corresponding URIs, which may provide additional information or resources related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicActorSchema, {
      example: null,
      description:
        'An array of PublicActor objects representing the results of the batch operation.',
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

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail.' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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
        'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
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
    category: t.String({
      example: null,
      description: 'A string indicating the category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, with properties as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects, providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier for the error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs with documentation about the error or recommended remediation steps.',
    }),
    message: t.String({ example: null, description: 'A string containing the error message.' }),
    status: t.String({ example: null, description: 'The status of the error as a string.' }),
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
  { example: null, description: 'Ye olde error' },
)

export const BatchResponsePublicActorWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing key-value pairs of link names to their associated URIs.',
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
    results: t.Array(PublicActorSchema, {
      example: null,
      description:
        'An array of PublicActor objects representing the results of the batch operation.',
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

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A string token used to fetch the next set of results in a paginated response.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const PublicFileSchema = t.Object(
  {
    fileId: t.String({
      example: null,
      description: 'A string representing the unique identifier for the file.',
    }),
    fileUsageType: t.UnionEnum(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING'], {
      example: null,
      description:
        "A string indicating the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
      default: undefined,
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the file.' }),
    ),
    type: t.Literal('FILE', {
      example: null,
      description: "A string indicating the type of the object, which is 'FILE' by default.",
      default: 'FILE',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL where the file can be accessed.',
      }),
    ),
  },
  { example: null, title: 'FILE' },
)

export const PublicLocationSchema = t.Object(
  {
    address: t.Optional(
      t.String({ example: null, description: 'A string providing the address of the location.' }),
    ),
    latitude: t.Number({
      example: null,
      description: 'A number indicating the latitude of the location.',
    }),
    longitude: t.Number({
      example: null,
      description: 'A number indicating the longitude of the location.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the location.' }),
    ),
    type: t.Literal('LOCATION', {
      example: null,
      description:
        "A string representing the type of the component, which is 'LOCATION' by default.",
      default: 'LOCATION',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string containing a URL associated with the location.',
      }),
    ),
  },
  { example: null, title: 'LOCATION' },
)

export const ContactAddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        example: null,
        description:
          'The city where the contact is located. It is a string representing the city name.',
      }),
    ),
    country: t.Optional(
      t.String({
        example: null,
        description:
          'The country where the contact is located. It is a string representing the country name.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        example: null,
        description:
          'The code representing the country of the contact. It is a string, typically an ISO 3166-1 alpha-2 country code.',
      }),
    ),
    state: t.Optional(
      t.String({
        example: null,
        description:
          'The state or region where the contact is located. It is a string representing the state or region name.',
      }),
    ),
    street: t.Optional(
      t.String({
        example: null,
        description:
          'The street address of the contact. It is a string representing the street name and number.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], {
        example: null,
        description: "The type of address, indicating whether it is a 'HOME' or 'WORK' address.",
        default: undefined,
      }),
    ),
    zip: t.Optional(
      t.String({
        example: null,
        description:
          "The postal code for the contact's address. It is a string representing the ZIP or postal code.",
      }),
    ),
  },
  { example: null },
)

export const ContactEmailSchema = t.Object(
  {
    email: t.String({
      example: null,
      description: 'The email address of the contact. This is a required field.',
    }),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], {
        example: null,
        description: "The type of email address, which can be either 'HOME' or 'WORK'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const ContactNameSchema = t.Object(
  {
    firstName: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the first name of the contact.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the last name of the contact.',
      }),
    ),
    middleName: t.Optional(
      t.String({
        example: null,
        description: 'An optional string representing the middle name of the contact.',
      }),
    ),
    prefix: t.Optional(
      t.String({
        example: null,
        description:
          "An optional string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
      }),
    ),
    suffix: t.Optional(
      t.String({
        example: null,
        description:
          "An optional string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
      }),
    ),
  },
  { example: null },
)

export const ContactOrgSchema = t.Object(
  {
    company: t.Optional(
      t.String({
        example: null,
        description: 'The name of the company the contact is associated with.',
      }),
    ),
    department: t.Optional(
      t.String({
        example: null,
        description: 'The department within the company where the contact works.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: null,
        description: 'The professional title or position held by the contact within the company.',
      }),
    ),
  },
  { example: null },
)

export const ContactPhoneSchema = t.Object(
  {
    phone: t.String({
      example: null,
      description: 'The phone number associated with the contact. This is a required field.',
    }),
    type: t.Optional(
      t.UnionEnum(['CELL', 'HOME', 'MAIN', 'WORK'], {
        example: null,
        description: "The type of phone, which can be 'CELL', 'MAIN', 'HOME', or 'WORK'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const ContactUrlSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], {
        example: null,
        description: "The type of URL, which can be either 'HOME' or 'WORK'.",
        default: undefined,
      }),
    ),
    url: t.String({
      example: null,
      description: 'The actual URL string associated with the contact.',
    }),
  },
  { example: null },
)

export const ContactProfileSchema = t.Object(
  {
    addresses: t.Array(ContactAddressSchema, {
      example: null,
      description:
        'An array of addresses associated with the contact, where each address includes type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
    }),
    emails: t.Array(ContactEmailSchema, {
      example: null,
      description:
        'An array of email addresses associated with the contact, where each email includes type (e.g., HOME, WORK) and the email address itself.',
    }),
    name: t.Optional(ContactNameSchema),
    org: t.Optional(ContactOrgSchema),
    phones: t.Array(ContactPhoneSchema, {
      example: null,
      description:
        'An array of phone numbers associated with the contact, where each phone number includes type (e.g., CELL, MAIN, HOME, WORK) and the phone number itself.',
    }),
    urls: t.Array(ContactUrlSchema, {
      example: null,
      description:
        'An array of URLs associated with the contact, where each URL includes type (e.g., HOME, WORK) and the URL itself.',
    }),
  },
  { example: null },
)

export const PublicContactSchema = t.Object(
  {
    contactProfile: ContactProfileSchema,
    type: t.Literal('CONTACT', {
      example: null,
      description: "A string indicating the type of the object, which is 'CONTACT' by default.",
      default: 'CONTACT',
    }),
  },
  { example: null, title: 'CONTACT' },
)

export const PublicUnsupportedContentSchema = t.Object(
  {
    type: t.Literal('UNSUPPORTED_CONTENT', {
      example: null,
      description:
        "A string indicating the type of content. The default value is 'UNSUPPORTED_CONTENT', and it must be 'UNSUPPORTED_CONTENT'.",
      default: 'UNSUPPORTED_CONTENT',
    }),
  },
  { example: null, title: 'UNSUPPORTED_CONTENT' },
)

export const PublicMessageHeaderSchema = t.Object(
  {
    fileId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the ID of a file associated with the message header, formatted as an int64.',
      }),
    ),
    text: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the text content of the message header.',
      }),
    ),
    type: t.Literal('MESSAGE_HEADER', {
      example: null,
      description:
        "A string indicating the type of the message header. The default and only valid value is 'MESSAGE_HEADER'.",
      default: 'MESSAGE_HEADER',
    }),
  },
  { example: null, title: 'MESSAGE_HEADER' },
)

export const QuickReplySchema = t.Object(
  {
    label: t.Optional(
      t.String({
        example: null,
        description: 'A human-readable label for the quick reply, displayed to the user.',
      }),
    ),
    value: t.String({
      example: null,
      description: 'The actual content or data of the quick reply, represented as a string.',
    }),
    valueType: t.UnionEnum(['TEXT', 'URL'], {
      example: null,
      description: "Indicates the type of the value, which can be either 'TEXT' or 'URL'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicQuickRepliesSchema = t.Object(
  {
    allowMultiSelect: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the user can select multiple quick replies at once.',
    }),
    allowUserInput: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
    }),
    quickReplies: t.Array(QuickReplySchema, {
      example: null,
      description:
        'An array of QuickReply objects, each representing a single quick reply option available to the user.',
    }),
    type: t.Literal('QUICK_REPLIES', {
      example: null,
      description:
        "A string indicating the type of the component, with a default value of 'QUICK_REPLIES'.",
      default: 'QUICK_REPLIES',
    }),
  },
  { example: null, title: 'QUICK_REPLIES' },
)

export const PublicWhatsAppTemplateMetadataSchema = t.Object(
  {
    contentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the ID of the content associated with the template. This is a 64-bit integer.',
      }),
    ),
    crmObjectIds: t.Record(
      t.String(),
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
      {
        example: null,
        description:
          'An object that maps CRM object names to their respective IDs, where each ID is a 64-bit integer.',
      },
    ),
    mappedTemplateId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
      }),
    ),
    parameters: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs where each key is a parameter name and each value is a string representing the parameter value.',
    }),
    rootMicId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the root MIC ID associated with the template. This is a 64-bit integer.',
      }),
    ),
    type: t.Literal('WHATSAPP_TEMPLATE_METADATA', {
      example: null,
      description:
        "A string representing the type of the metadata, which is always 'WHATSAPP_TEMPLATE_METADATA'.",
      default: 'WHATSAPP_TEMPLATE_METADATA',
    }),
  },
  { example: null, title: 'WHATSAPP_TEMPLATE_METADATA' },
)

export const SocialMetadataSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the media content.' }),
    ),
    id: t.Optional(t.String({ example: null, description: 'A unique identifier for the media.' })),
    mediaTitle: t.Optional(
      t.String({ example: null, description: 'The title of the media content.' }),
    ),
    mediaType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          "The type of media represented, such as 'PHOTO', 'VIDEO', 'CAROUSEL', etc. This is a required field.",
        default: undefined,
      },
    ),
    mediaUrl: t.Optional(
      t.String({ example: null, description: 'The URL where the media can be accessed.' }),
    ),
    mediaUrlString: t.Optional(
      t.String({ example: null, description: 'A string representing the URL of the media.' }),
    ),
    thumbnailUrl: t.Optional(
      t.String({ example: null, description: 'The URL of the thumbnail image for the media.' }),
    ),
  },
  { example: null },
)

export const PublicSocialMetadataAttachmentSchema = t.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: t.Literal('SOCIAL_MEDIA_METADATA', {
      example: null,
      description:
        "A string indicating the type of metadata, which is always 'SOCIAL_MEDIA_METADATA'.",
      default: 'SOCIAL_MEDIA_METADATA',
    }),
  },
  { example: null, title: 'SOCIAL_MEDIA_METADATA' },
)

export const PublicClientSchema = t.Object(
  {
    clientType: t.UnionEnum(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN'], {
      example: null,
      description:
        "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
      default: undefined,
    }),
    integrationAppId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An optional identifier for the integration application associated with the client. It is an integer value.',
      }),
    ),
  },
  { example: null },
)

export const PublicDeliveryIdentifierSchema = t.Object(
  {
    type: t.UnionEnum(
      ['CHANNEL_SPECIFIC_OPAQUE_ID', 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE'],
      {
        example: null,
        description:
          "A string indicating the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
        default: undefined,
      },
    ),
    value: t.String({
      example: null,
      description:
        'A string representing the actual value of the delivery identifier, such as an email address or phone number.',
    }),
  },
  { example: null },
)

export const PublicRecipientSchema = t.Object(
  {
    actorId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the actor, represented as a string.',
      }),
    ),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: t.Optional(
      t.String({
        example: null,
        description: 'The name of the recipient, represented as a string.',
      }),
    ),
    recipientField: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a specific field related to the recipient.',
      }),
    ),
  },
  { example: null },
)

export const PublicSenderSchema = t.Object(
  {
    actorId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the sender, represented as a string.',
      }),
    ),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    name: t.Optional(
      t.String({ example: null, description: 'The name of the sender, represented as a string.' }),
    ),
    senderField: t.Optional(
      t.String({
        example: null,
        description: 'A string field associated with the sender, purpose unspecified.',
      }),
    ),
  },
  { example: null },
)

export const PublicMessageFailureDetailsSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        example: null,
        description:
          'A string containing a description of the error encountered during message processing.',
      }),
    ),
    errorMessageTokens: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
    }),
  },
  { example: null },
)

export const PublicMessageStatusSchema = t.Object(
  {
    failureDetails: t.Optional(PublicMessageFailureDetailsSchema),
    statusType: t.UnionEnum(['FAILED', 'READ', 'RECEIVED', 'SENT'], {
      example: null,
      description:
        "The type of status for the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicConversationsMessageSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this message is archived.',
    }),
    attachments: t.Array(
      t.Union(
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
        { example: null },
      ),
      {
        example: null,
        description:
          'An array of attachments included with this message, which can be of various types such as files, locations, or social media metadata.',
      },
    ),
    channelAccountId: t.String({
      example: null,
      description: 'The identifier of the channel account associated with this message.',
    }),
    channelId: t.String({
      example: null,
      description: 'The identifier of the channel through which this message was sent.',
    }),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description: 'The identifier of the conversation thread to which this message belongs.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this message was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the actor who created this message.',
    }),
    direction: t.UnionEnum(['INCOMING', 'OUTGOING'], {
      example: null,
      description:
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      default: undefined,
    }),
    id: t.String({ example: null, description: 'The unique identifier for this message.' }),
    inReplyToId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier of the message to which this message is a reply, if applicable.',
      }),
    ),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description:
        'An array of recipients of this message, each represented as a PublicRecipient object.',
    }),
    richText: t.Optional(
      t.String({
        example: null,
        description: 'The rich text content of the message, which may include formatting.',
      }),
    ),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description:
        'An array of senders involved in this message, each represented as a PublicSender object.',
    }),
    status: t.Optional(PublicMessageStatusSchema),
    subject: t.Optional(
      t.String({ example: null, description: 'The subject of the message, if applicable.' }),
    ),
    text: t.String({ example: null, description: 'The plain text content of the message.' }),
    truncationStatus: t.UnionEnum(
      ['NOT_TRUNCATED', 'TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY'],
      {
        example: null,
        description:
          "Indicates the truncation status of the message content, with possible values being 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', or 'TRUNCATED'.",
        default: undefined,
      },
    ),
    type: t.Literal('MESSAGE', {
      example: null,
      description: "The type of the message, which is always 'MESSAGE'.",
      default: 'MESSAGE',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this message was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const PublicCommentSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the comment is archived.',
    }),
    attachments: t.Array(
      t.Union(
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
        { example: null },
      ),
      {
        example: null,
        description:
          'An array of attachments associated with the comment, which can include files, locations, contacts, and other types of content.',
      },
    ),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description:
        'The unique identifier of the conversation thread to which this comment belongs.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the comment was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the user who created the comment.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for the comment.' }),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description:
        'An array of recipients associated with the comment, each represented by a PublicRecipient object.',
    }),
    richText: t.String({
      example: null,
      description: 'The rich text content of the comment, which may include formatting.',
    }),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description:
        'An array of senders associated with the comment, each represented by a PublicSender object.',
    }),
    text: t.String({ example: null, description: 'The plain text content of the comment.' }),
    type: t.Literal('COMMENT', {
      example: null,
      description: "The type of the message, which is always 'COMMENT' for this component.",
      default: 'COMMENT',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the comment was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const PublicWelcomeMessageSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this welcome message is archived.',
    }),
    channelAccountId: t.String({
      example: null,
      description:
        'The unique identifier for the channel account associated with this welcome message.',
    }),
    channelId: t.String({
      example: null,
      description:
        'The unique identifier for the channel through which this welcome message is sent.',
    }),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description:
        'The unique identifier for the conversation thread to which this welcome message belongs.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this welcome message was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the user or system that created this welcome message.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this welcome message.' }),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description: 'An array of objects representing the recipients of this welcome message.',
    }),
    richText: t.Optional(
      t.String({
        example: null,
        description: 'The rich text content of the welcome message, which may include formatting.',
      }),
    ),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description: 'An array of objects representing the senders of this welcome message.',
    }),
    text: t.String({
      example: null,
      description: 'The plain text content of the welcome message.',
    }),
    type: t.Literal('WELCOME_MESSAGE', {
      example: null,
      description:
        "A string indicating the type of message, which is 'WELCOME_MESSAGE' by default.",
      default: 'WELCOME_MESSAGE',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when this welcome message was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const PublicAssignmentMessageSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this message is archived.',
    }),
    assignedFrom: t.Optional(
      t.String({
        example: null,
        description: 'The identifier of the actor from whom the conversation was assigned.',
      }),
    ),
    assignedTo: t.Optional(
      t.String({
        example: null,
        description: 'The identifier of the actor to whom the conversation is assigned.',
      }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description: 'The unique identifier of the conversation thread associated with this message.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this message was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the actor who created this message.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this assignment message.',
    }),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description:
        'An array of recipients involved in this message, each represented by a PublicRecipient object.',
    }),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description:
        'An array of senders involved in this message, each represented by a PublicSender object.',
    }),
    type: t.Literal('ASSIGNMENT', {
      example: null,
      description: "The type of message, which is 'ASSIGNMENT'.",
      default: 'ASSIGNMENT',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this message was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const PublicThreadStatusChangeSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this status change has been archived.',
    }),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description:
        'The unique identifier of the conversation thread whose status is being changed.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this status change was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the user or system that created this status change.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this status change.' }),
    newStatus: t.UnionEnum(['CLOSED', 'OPEN'], {
      example: null,
      description:
        "A string representing the new status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
      default: undefined,
    }),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description:
        'An array of objects representing the recipients involved in this status change.',
    }),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description: 'An array of objects representing the senders involved in this status change.',
    }),
    type: t.Literal('THREAD_STATUS_CHANGE', {
      example: null,
      description: "A string indicating the type of change. Defaults to 'THREAD_STATUS_CHANGE'.",
      default: 'THREAD_STATUS_CHANGE',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when this status change was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const PublicThreadInboxChangeSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this inbox change event has been archived.',
    }),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description:
        'The unique identifier for the conversation thread associated with this inbox change.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this inbox change was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the user or system that created this inbox change.',
    }),
    fromInboxId: t.String({
      example: null,
      description: 'The unique identifier of the inbox from which the thread is moved.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this inbox change event.',
    }),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description:
        'An array of objects representing the recipients involved in the conversation thread.',
    }),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description:
        'An array of objects representing the senders involved in the conversation thread.',
    }),
    toInboxId: t.String({
      example: null,
      description: 'The unique identifier of the inbox to which the thread is moved.',
    }),
    type: t.Literal('THREAD_INBOX_CHANGE', {
      example: null,
      description: "A string indicating the type of change, which is 'THREAD_INBOX_CHANGE'.",
      default: 'THREAD_INBOX_CHANGE',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when this inbox change was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicMessageForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(
      t.Union(
        [
          PublicConversationsMessageSchema,
          PublicCommentSchema,
          PublicWelcomeMessageSchema,
          PublicAssignmentMessageSchema,
          PublicThreadStatusChangeSchema,
          PublicThreadInboxChangeSchema,
        ],
        { example: null },
      ),
      {
        example: null,
        description:
          'An array of public messages, which can include various types such as conversations messages, comments, welcome messages, assignment messages, thread status changes, and thread inbox changes.',
      },
    ),
  },
  { example: null },
)

export const PublicThreadAssociationsSchema = t.Object(
  {
    associatedTicketId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the associated ticket, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const PublicThreadSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the thread is archived.',
    }),
    assignedTo: t.Optional(
      t.String({
        example: null,
        description: 'The identifier of the user to whom the thread is assigned.',
      }),
    ),
    associatedContactId: t.String({
      example: null,
      description: 'The identifier of the contact associated with the thread.',
    }),
    closedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the thread was closed, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the thread was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the conversation thread.',
    }),
    inboxId: t.String({
      example: null,
      description: 'The identifier of the inbox where the thread is located.',
    }),
    latestMessageReceivedTimestamp: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the latest message was received, in ISO 8601 format.',
      }),
    ),
    latestMessageSentTimestamp: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the latest message was sent, in ISO 8601 format.',
      }),
    ),
    latestMessageTimestamp: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time of the latest message in the thread, in ISO 8601 format.',
      }),
    ),
    originalChannelAccountId: t.String({
      example: null,
      description: 'The identifier of the original channel account associated with the thread.',
    }),
    originalChannelId: t.String({
      example: null,
      description: 'The identifier of the original channel where the thread was initiated.',
    }),
    spam: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the thread is marked as spam.',
    }),
    status: t.UnionEnum(['CLOSED', 'OPEN'], {
      example: null,
      description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
      default: undefined,
    }),
    threadAssociations: t.Optional(PublicThreadAssociationsSchema),
  },
  { example: null },
)

export const CollectionResponsePublicThreadForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicThreadSchema, {
      example: null,
      description:
        'An array of PublicThread objects, representing the individual threads in the collection.',
    }),
  },
  { example: null },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description:
        'A string token used to identify the position before the current page in the pagination sequence.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that links to the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const PublicChannelSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the channel, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the channel, represented as a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicChannelSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicChannelSchema, {
      example: null,
      description:
        'An array containing the public channel objects. Each item in the array is a reference to a PublicChannel schema.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of public channels available. It is an integer value.',
    }),
  },
  { example: null },
)

export const PublicChannelAccountSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is currently active.',
    }),
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the channel account was archived, in ISO 8601 format.',
      }),
    ),
    authorized: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is authorized.',
    }),
    channelId: t.String({
      example: null,
      description:
        'The unique identifier for the channel associated with this account, represented as a string.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the channel account was created, in ISO 8601 format.',
    }),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    id: t.String({
      example: null,
      description: 'The unique identifier for the channel account, represented as a string.',
    }),
    inboxId: t.String({
      example: null,
      description:
        'The unique identifier for the inbox associated with this channel account, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the channel account, represented as a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicChannelAccountSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicChannelAccountSchema, {
      example: null,
      description:
        'An array of public channel account objects, each containing details about a specific channel account.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of public channel accounts available. It is an integer value.',
    }),
  },
  { example: null },
)

export const PublicInboxSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the inbox is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the inbox was archived, in ISO 8601 format. This property is optional.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the inbox was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the inbox. It is a string.',
    }),
    name: t.String({ example: null, description: 'The name of the inbox. It is a string.' }),
    type: t.UnionEnum(['HELP_DESK', 'INBOX'], {
      example: null,
      description: "The type of the inbox, which can be either 'INBOX' or 'HELP_DESK'.",
      default: undefined,
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the inbox was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicInboxSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicInboxSchema, {
      example: null,
      description:
        'An array of public inbox objects, each representing a single inbox with its details.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of public inboxes available. It is an integer value.',
    }),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. It is an object with string properties.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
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

export const PublicFileEggSchema = t.Object(
  {
    fileId: t.String({
      example: null,
      description: 'A string representing the unique identifier of the file.',
    }),
    type: t.Literal('FILE', {
      example: null,
      description: "A string indicating the type of the component, which is always 'FILE'.",
      default: 'FILE',
    }),
  },
  { example: null, title: 'FILE' },
)

export const PublicQuickRepliesEggSchema = t.Object(
  {
    quickReplies: t.Array(QuickReplySchema, {
      example: null,
      description:
        'An array of QuickReply objects, each representing an individual quick reply option available to the user.',
    }),
    type: t.Literal('QUICK_REPLIES', {
      example: null,
      description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
      default: 'QUICK_REPLIES',
    }),
  },
  { example: null, title: 'QUICK_REPLIES' },
)

export const PublicSocialMediaEggSchema = t.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: t.Literal('SOCIAL_MEDIA_METADATA', {
      example: null,
      description:
        "A string that specifies the type of the component. The default value is 'SOCIAL_MEDIA_METADATA'.",
      default: 'SOCIAL_MEDIA_METADATA',
    }),
  },
  { example: null, title: 'SOCIAL_MEDIA_METADATA' },
)

export const PublicCommentEggSchema = t.Object(
  {
    attachments: t.Array(
      t.Union([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema], {
        example: null,
      }),
      {
        example: null,
        description:
          'An array of attachments associated with the comment. Each attachment can be a file, quick reply, or social media metadata.',
      },
    ),
    richText: t.Optional(
      t.String({
        example: null,
        description:
          'A string containing the rich text content of the comment, allowing for formatting.',
      }),
    ),
    text: t.String({
      example: null,
      description: 'A string containing the plain text content of the comment.',
    }),
    type: t.Literal('COMMENT', {
      example: null,
      description: "A string indicating the type of the object, which is 'COMMENT' by default.",
      default: 'COMMENT',
    }),
  },
  { example: null },
)

export const PublicRecipientEggSchema = t.Object(
  {
    actorId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the actor, represented as a string.',
      }),
    ),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    deliveryIdentifiers: t.Array(PublicDeliveryIdentifierSchema, {
      example: null,
      description:
        'An array of delivery identifiers, each represented by a PublicDeliveryIdentifier object, used to specify the methods or channels through which the recipient can receive messages.',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description: 'The name of the recipient, represented as a string.',
      }),
    ),
    recipientField: t.Optional(
      t.String({
        example: null,
        description: 'A field associated with the recipient, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const PublicConversationsMessageEggSchema = t.Object(
  {
    attachments: t.Array(
      t.Union([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema], {
        example: null,
      }),
      {
        example: null,
        description:
          'An array of attachments associated with the message. Each attachment can be a file, quick reply, or social media metadata.',
      },
    ),
    channelAccountId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the channel account used to send the message.',
    }),
    channelId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the channel through which the message is sent.',
    }),
    recipients: t.Array(PublicRecipientEggSchema, {
      example: null,
      description:
        'An array of recipient objects representing the intended recipients of the message.',
    }),
    richText: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the rich text content of the message.',
      }),
    ),
    senderActorId: t.String({
      example: null,
      description: 'A string representing the unique identifier of the sender actor.',
    }),
    subject: t.Optional(
      t.String({ example: null, description: 'A string representing the subject of the message.' }),
    ),
    text: t.String({
      example: null,
      description: 'A string containing the plain text content of the message.',
    }),
    type: t.Literal('MESSAGE', {
      example: null,
      description: "A string indicating the type of message. The default value is 'MESSAGE'.",
      default: 'MESSAGE',
    }),
  },
  { example: null },
)

export const PublicMessageSchema = t.Union(
  [
    PublicConversationsMessageSchema,
    PublicCommentSchema,
    PublicWelcomeMessageSchema,
    PublicAssignmentMessageSchema,
    PublicThreadStatusChangeSchema,
    PublicThreadInboxChangeSchema,
  ],
  { example: null },
)

export const PublicMessageContentSchema = t.Object(
  {
    richText: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the rich text content of the message, which may include formatting and other rich text features.',
      }),
    ),
    text: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the plain text content of the message.',
      }),
    ),
  },
  { example: null },
)

export const PublicMessageEggSchema = t.Union(
  [PublicConversationsMessageEggSchema, PublicCommentEggSchema],
  { example: null },
)

export const PublicThreadAssignRequestSchema = t.Object(
  {
    actorId: t.String({
      example: null,
      description:
        'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
    }),
  },
  { example: null },
)

export const PublicThreadUpdateRequestSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the thread is archived.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['CLOSED', 'OPEN'], {
        example: null,
        description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)
