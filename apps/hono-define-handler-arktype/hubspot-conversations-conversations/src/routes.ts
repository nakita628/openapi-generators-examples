import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AgentActorSchema = type({
  'avatar?': type('string').describe(
    'A string representing the URL to the avatar image of the agent.',
  ),
  'email?': type('string').describe('A string containing the email address of the agent.'),
  id: type('string').describe('A string that uniquely identifies the agent actor.'),
  'name?': type('string').describe('A string representing the name of the agent.'),
  type: type("'AGENT'").describe(
    "A string representing the type of actor, which is always 'AGENT' for this component.",
  ),
})

export type AgentActor = typeof AgentActorSchema.infer

export const BatchInputStringSchema = type({
  inputs: type('string[]').describe(
    'An array of strings that are required for the batch operation. Each item in the array is a string.',
  ),
})

export type BatchInputString = typeof BatchInputStringSchema.infer

export const BotActorSchema = type({
  'avatar?': type('string').describe(
    'A string representing the URL of the avatar image for the bot actor.',
  ),
  id: type('string').describe('A string representing the unique identifier for the bot actor.'),
  'name?': type('string').describe('A string representing the name of the bot actor.'),
  type: type("'BOT'").describe(
    "A string indicating the type of actor, which is always 'BOT' for this component.",
  ),
})

export type BotActor = typeof BotActorSchema.infer

export const IntegratorActorSchema = type({
  'avatar?': type('string').describe(
    'A string containing the URL or identifier for the avatar image of the integrator actor.',
  ),
  id: type('string').describe('A string that uniquely identifies the integrator actor.'),
  name: type('string').describe('A string representing the name of the integrator actor.'),
  type: type("'INTEGRATOR'").describe(
    "A string representing the type of actor, with the default value 'INTEGRATOR'.",
  ),
})

export type IntegratorActor = typeof IntegratorActorSchema.infer

export const SystemActorSchema = type({
  id: type('string').describe('A string that uniquely identifies the system actor.'),
  type: type("'SYSTEM'").describe(
    "A string that specifies the type of actor, which is 'SYSTEM' for this component.",
  ),
})

export type SystemActor = typeof SystemActorSchema.infer

export const VisitorActorSchema = type({
  'avatar?': type('string').describe(
    "A string representing the URL of the visitor's avatar image.",
  ),
  'email?': type('string').describe('A string containing the email address of the visitor.'),
  id: type('string').describe('A string representing the unique identifier for the visitor actor.'),
  'name?': type('string').describe('A string containing the name of the visitor.'),
  type: type("'VISITOR'").describe(
    "A string indicating the type of actor, which is 'VISITOR' for this component.",
  ),
})

export type VisitorActor = typeof VisitorActorSchema.infer

export const EmailActorSchema = type({
  email: type('string').describe(
    'A string containing the email address associated with the actor.',
  ),
  id: type('string').describe('A string that uniquely identifies the email actor.'),
  type: type("'EMAIL'").describe(
    "A string representing the type of actor, which defaults to 'EMAIL'.",
  ),
})

export type EmailActor = typeof EmailActorSchema.infer

export const LlmActorSchema = type({
  'avatar?': type('string').describe(
    'A string representing the URL of the avatar image for the LLM actor.',
  ),
  id: type('string').describe('A unique identifier for the LLM actor, represented as a string.'),
  'name?': type('string').describe('The name of the LLM actor, represented as a string.'),
  type: type("'LLM'").describe(
    "A string indicating the type of actor, which is always 'LLM' for this component.",
  ),
})

export type LlmActor = typeof LlmActorSchema.infer

export const PublicActorSchema = type(
  type(
    type(
      type(type(type(AgentActorSchema).or(BotActorSchema)).or(IntegratorActorSchema)).or(
        SystemActorSchema,
      ),
    ).or(VisitorActorSchema),
  ).or(EmailActorSchema),
).or(LlmActorSchema)

export type PublicActor = typeof PublicActorSchema.infer

export const BatchResponsePublicActorSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to their corresponding URIs, which may provide additional information or resources related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicActorSchema)
    .array()
    .describe('An array of PublicActor objects representing the results of the batch operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicActor = typeof BatchResponsePublicActorSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string indicating the category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, with properties as arrays of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects, providing further information about the error.'),
  'id?': type('string').describe('A string representing the unique identifier for the error.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs with documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe('A string containing the error message.'),
  status: type('string').describe('The status of the error as a string.'),
  'subCategory?': type({}).describe(
    'An object providing more specific details about the error category.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponsePublicActorWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors encountered during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs of link names to their associated URIs.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicActorSchema)
    .array()
    .describe('An array of PublicActor objects representing the results of the batch operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicActorWithErrors =
  typeof BatchResponsePublicActorWithErrorsSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used to fetch the next set of results in a paginated response.',
  ),
  'link?': type('string').describe('A string containing the URL link to the next page of results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const PublicFileSchema = type({
  fileId: type('string').describe('A string representing the unique identifier for the file.'),
  fileUsageType: type("'AUDIO' | 'IMAGE' | 'OTHER' | 'STICKER' | 'VOICE_RECORDING'").describe(
    "A string indicating the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
  ),
  'name?': type('string').describe('A string representing the name of the file.'),
  type: type("'FILE'").describe(
    "A string indicating the type of the object, which is 'FILE' by default.",
  ),
  'url?': type('string').describe('A string representing the URL where the file can be accessed.'),
})

export type PublicFile = typeof PublicFileSchema.infer

export const PublicLocationSchema = type({
  'address?': type('string').describe('A string providing the address of the location.'),
  latitude: type('number').describe('A number indicating the latitude of the location.'),
  longitude: type('number').describe('A number indicating the longitude of the location.'),
  'name?': type('string').describe('A string representing the name of the location.'),
  type: type("'LOCATION'").describe(
    "A string representing the type of the component, which is 'LOCATION' by default.",
  ),
  'url?': type('string').describe('A string containing a URL associated with the location.'),
})

export type PublicLocation = typeof PublicLocationSchema.infer

export const ContactAddressSchema = type({
  'city?': type('string').describe(
    'The city where the contact is located. It is a string representing the city name.',
  ),
  'country?': type('string').describe(
    'The country where the contact is located. It is a string representing the country name.',
  ),
  'countryCode?': type('string').describe(
    'The code representing the country of the contact. It is a string, typically an ISO 3166-1 alpha-2 country code.',
  ),
  'state?': type('string').describe(
    'The state or region where the contact is located. It is a string representing the state or region name.',
  ),
  'street?': type('string').describe(
    'The street address of the contact. It is a string representing the street name and number.',
  ),
  'type?': type("'HOME' | 'WORK'").describe(
    "The type of address, indicating whether it is a 'HOME' or 'WORK' address.",
  ),
  'zip?': type('string').describe(
    "The postal code for the contact's address. It is a string representing the ZIP or postal code.",
  ),
})

export type ContactAddress = typeof ContactAddressSchema.infer

export const ContactEmailSchema = type({
  email: type('string').describe('The email address of the contact. This is a required field.'),
  'type?': type("'HOME' | 'WORK'").describe(
    "The type of email address, which can be either 'HOME' or 'WORK'.",
  ),
})

export type ContactEmail = typeof ContactEmailSchema.infer

export const ContactNameSchema = type({
  'firstName?': type('string').describe('A string representing the first name of the contact.'),
  'lastName?': type('string').describe('A string representing the last name of the contact.'),
  'middleName?': type('string').describe(
    'An optional string representing the middle name of the contact.',
  ),
  'prefix?': type('string').describe(
    "An optional string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
  ),
  'suffix?': type('string').describe(
    "An optional string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
  ),
})

export type ContactName = typeof ContactNameSchema.infer

export const ContactOrgSchema = type({
  'company?': type('string').describe('The name of the company the contact is associated with.'),
  'department?': type('string').describe(
    'The department within the company where the contact works.',
  ),
  'title?': type('string').describe(
    'The professional title or position held by the contact within the company.',
  ),
})

export type ContactOrg = typeof ContactOrgSchema.infer

export const ContactPhoneSchema = type({
  phone: type('string').describe(
    'The phone number associated with the contact. This is a required field.',
  ),
  'type?': type("'CELL' | 'HOME' | 'MAIN' | 'WORK'").describe(
    "The type of phone, which can be 'CELL', 'MAIN', 'HOME', or 'WORK'.",
  ),
})

export type ContactPhone = typeof ContactPhoneSchema.infer

export const ContactUrlSchema = type({
  'type?': type("'HOME' | 'WORK'").describe(
    "The type of URL, which can be either 'HOME' or 'WORK'.",
  ),
  url: type('string').describe('The actual URL string associated with the contact.'),
})

export type ContactUrl = typeof ContactUrlSchema.infer

export const ContactProfileSchema = type({
  addresses: type(ContactAddressSchema)
    .array()
    .describe(
      'An array of addresses associated with the contact, where each address includes type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
    ),
  emails: type(ContactEmailSchema)
    .array()
    .describe(
      'An array of email addresses associated with the contact, where each email includes type (e.g., HOME, WORK) and the email address itself.',
    ),
  'name?': ContactNameSchema,
  'org?': ContactOrgSchema,
  phones: type(ContactPhoneSchema)
    .array()
    .describe(
      'An array of phone numbers associated with the contact, where each phone number includes type (e.g., CELL, MAIN, HOME, WORK) and the phone number itself.',
    ),
  urls: type(ContactUrlSchema)
    .array()
    .describe(
      'An array of URLs associated with the contact, where each URL includes type (e.g., HOME, WORK) and the URL itself.',
    ),
})

export type ContactProfile = typeof ContactProfileSchema.infer

export const PublicContactSchema = type({
  contactProfile: ContactProfileSchema,
  type: type("'CONTACT'").describe(
    "A string indicating the type of the object, which is 'CONTACT' by default.",
  ),
})

export type PublicContact = typeof PublicContactSchema.infer

export const PublicUnsupportedContentSchema = type({
  type: type("'UNSUPPORTED_CONTENT'").describe(
    "A string indicating the type of content. The default value is 'UNSUPPORTED_CONTENT', and it must be 'UNSUPPORTED_CONTENT'.",
  ),
})

export type PublicUnsupportedContent = typeof PublicUnsupportedContentSchema.infer

export const PublicMessageHeaderSchema = type({
  'fileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the ID of a file associated with the message header, formatted as an int64.',
    ),
  'text?': type('string').describe('A string containing the text content of the message header.'),
  type: type("'MESSAGE_HEADER'").describe(
    "A string indicating the type of the message header. The default and only valid value is 'MESSAGE_HEADER'.",
  ),
})

export type PublicMessageHeader = typeof PublicMessageHeaderSchema.infer

export const QuickReplySchema = type({
  'label?': type('string').describe(
    'A human-readable label for the quick reply, displayed to the user.',
  ),
  value: type('string').describe(
    'The actual content or data of the quick reply, represented as a string.',
  ),
  valueType: type("'TEXT' | 'URL'").describe(
    "Indicates the type of the value, which can be either 'TEXT' or 'URL'.",
  ),
})

export type QuickReply = typeof QuickReplySchema.infer

export const PublicQuickRepliesSchema = type({
  allowMultiSelect: type('boolean').describe(
    'A boolean indicating whether the user can select multiple quick replies at once.',
  ),
  allowUserInput: type('boolean').describe(
    'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
  ),
  quickReplies: type(QuickReplySchema)
    .array()
    .describe(
      'An array of QuickReply objects, each representing a single quick reply option available to the user.',
    ),
  type: type("'QUICK_REPLIES'").describe(
    "A string indicating the type of the component, with a default value of 'QUICK_REPLIES'.",
  ),
})

export type PublicQuickReplies = typeof PublicQuickRepliesSchema.infer

export const PublicWhatsAppTemplateMetadataSchema = type({
  'contentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the ID of the content associated with the template. This is a 64-bit integer.',
    ),
  crmObjectIds: type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe(
    'An object that maps CRM object names to their respective IDs, where each ID is a 64-bit integer.',
  ),
  'mappedTemplateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the ID of the mapped template. This is a 64-bit integer.'),
  parameters: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs where each key is a parameter name and each value is a string representing the parameter value.',
  ),
  'rootMicId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the root MIC ID associated with the template. This is a 64-bit integer.',
    ),
  type: type("'WHATSAPP_TEMPLATE_METADATA'").describe(
    "A string representing the type of the metadata, which is always 'WHATSAPP_TEMPLATE_METADATA'.",
  ),
})

export type PublicWhatsAppTemplateMetadata = typeof PublicWhatsAppTemplateMetadataSchema.infer

export const SocialMetadataSchema = type({
  'description?': type('string').describe('A description of the media content.'),
  'id?': type('string').describe('A unique identifier for the media.'),
  'mediaTitle?': type('string').describe('The title of the media content.'),
  mediaType: type(
    "'ARTICLE' | 'AUDIO' | 'CAROUSEL' | 'DOCUMENT' | 'GIF' | 'LINK' | 'NONE' | 'PHOTO' | 'POLL' | 'STORY' | 'VIDEO'",
  ).describe(
    "The type of media represented, such as 'PHOTO', 'VIDEO', 'CAROUSEL', etc. This is a required field.",
  ),
  'mediaUrl?': type('string').describe('The URL where the media can be accessed.'),
  'mediaUrlString?': type('string').describe('A string representing the URL of the media.'),
  'thumbnailUrl?': type('string').describe('The URL of the thumbnail image for the media.'),
})

export type SocialMetadata = typeof SocialMetadataSchema.infer

export const PublicSocialMetadataAttachmentSchema = type({
  socialMetadata: SocialMetadataSchema,
  type: type("'SOCIAL_MEDIA_METADATA'").describe(
    "A string indicating the type of metadata, which is always 'SOCIAL_MEDIA_METADATA'.",
  ),
})

export type PublicSocialMetadataAttachment = typeof PublicSocialMetadataAttachmentSchema.infer

export const PublicClientSchema = type({
  clientType: type("'HUBSPOT' | 'INTEGRATION' | 'SYSTEM' | 'UNKNOWN'").describe(
    "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
  ),
  'integrationAppId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An optional identifier for the integration application associated with the client. It is an integer value.',
  ),
})

export type PublicClient = typeof PublicClientSchema.infer

export const PublicDeliveryIdentifierSchema = type({
  type: type(
    "'CHANNEL_SPECIFIC_OPAQUE_ID' | 'HS_EMAIL_ADDRESS' | 'HS_PHONE_NUMBER' | 'HS_SHORT_CODE'",
  ).describe(
    "A string indicating the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
  ),
  value: type('string').describe(
    'A string representing the actual value of the delivery identifier, such as an email address or phone number.',
  ),
})

export type PublicDeliveryIdentifier = typeof PublicDeliveryIdentifierSchema.infer

export const PublicRecipientSchema = type({
  'actorId?': type('string').describe(
    'The unique identifier for the actor, represented as a string.',
  ),
  deliveryIdentifier: PublicDeliveryIdentifierSchema,
  'name?': type('string').describe('The name of the recipient, represented as a string.'),
  'recipientField?': type('string').describe(
    'A string representing a specific field related to the recipient.',
  ),
})

export type PublicRecipient = typeof PublicRecipientSchema.infer

export const PublicSenderSchema = type({
  'actorId?': type('string').describe(
    'The unique identifier for the sender, represented as a string.',
  ),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  'name?': type('string').describe('The name of the sender, represented as a string.'),
  'senderField?': type('string').describe(
    'A string field associated with the sender, purpose unspecified.',
  ),
})

export type PublicSender = typeof PublicSenderSchema.infer

export const PublicMessageFailureDetailsSchema = type({
  'errorMessage?': type('string').describe(
    'A string containing a description of the error encountered during message processing.',
  ),
  errorMessageTokens: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
  ),
})

export type PublicMessageFailureDetails = typeof PublicMessageFailureDetailsSchema.infer

export const PublicMessageStatusSchema = type({
  'failureDetails?': PublicMessageFailureDetailsSchema,
  statusType: type("'FAILED' | 'READ' | 'RECEIVED' | 'SENT'").describe(
    "The type of status for the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
  ),
})

export type PublicMessageStatus = typeof PublicMessageStatusSchema.infer

export const PublicConversationsMessageSchema = type({
  archived: type('boolean').describe('A boolean indicating whether this message is archived.'),
  attachments: type(
    type(
      type(
        type(
          type(
            type(type(type(PublicFileSchema).or(PublicLocationSchema)).or(PublicContactSchema)).or(
              PublicUnsupportedContentSchema,
            ),
          ).or(PublicMessageHeaderSchema),
        ).or(PublicQuickRepliesSchema),
      ).or(PublicWhatsAppTemplateMetadataSchema),
    ).or(PublicSocialMetadataAttachmentSchema),
  )
    .array()
    .describe(
      'An array of attachments included with this message, which can be of various types such as files, locations, or social media metadata.',
    ),
  channelAccountId: type('string').describe(
    'The identifier of the channel account associated with this message.',
  ),
  channelId: type('string').describe(
    'The identifier of the channel through which this message was sent.',
  ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The identifier of the conversation thread to which this message belongs.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this message was created, in ISO 8601 format.'),
  createdBy: type('string').describe('The identifier of the actor who created this message.'),
  direction: type("'INCOMING' | 'OUTGOING'").describe(
    "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
  ),
  id: type('string').describe('The unique identifier for this message.'),
  'inReplyToId?': type('string').describe(
    'The identifier of the message to which this message is a reply, if applicable.',
  ),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe(
      'An array of recipients of this message, each represented as a PublicRecipient object.',
    ),
  'richText?': type('string').describe(
    'The rich text content of the message, which may include formatting.',
  ),
  senders: type(PublicSenderSchema)
    .array()
    .describe(
      'An array of senders involved in this message, each represented as a PublicSender object.',
    ),
  'status?': PublicMessageStatusSchema,
  'subject?': type('string').describe('The subject of the message, if applicable.'),
  text: type('string').describe('The plain text content of the message.'),
  truncationStatus: type(
    "'NOT_TRUNCATED' | 'TRUNCATED' | 'TRUNCATED_TO_MOST_RECENT_REPLY'",
  ).describe(
    "Indicates the truncation status of the message content, with possible values being 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', or 'TRUNCATED'.",
  ),
  type: type("'MESSAGE'").describe("The type of the message, which is always 'MESSAGE'."),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this message was last updated, in ISO 8601 format.'),
})

export type PublicConversationsMessage = typeof PublicConversationsMessageSchema.infer

export const PublicCommentSchema = type({
  archived: type('boolean').describe('A boolean indicating whether the comment is archived.'),
  attachments: type(
    type(
      type(
        type(
          type(
            type(type(type(PublicFileSchema).or(PublicLocationSchema)).or(PublicContactSchema)).or(
              PublicUnsupportedContentSchema,
            ),
          ).or(PublicMessageHeaderSchema),
        ).or(PublicQuickRepliesSchema),
      ).or(PublicWhatsAppTemplateMetadataSchema),
    ).or(PublicSocialMetadataAttachmentSchema),
  )
    .array()
    .describe(
      'An array of attachments associated with the comment, which can include files, locations, contacts, and other types of content.',
    ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The unique identifier of the conversation thread to which this comment belongs.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the comment was created, in ISO 8601 format.'),
  createdBy: type('string').describe('The identifier of the user who created the comment.'),
  id: type('string').describe('The unique identifier for the comment.'),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe(
      'An array of recipients associated with the comment, each represented by a PublicRecipient object.',
    ),
  richText: type('string').describe(
    'The rich text content of the comment, which may include formatting.',
  ),
  senders: type(PublicSenderSchema)
    .array()
    .describe(
      'An array of senders associated with the comment, each represented by a PublicSender object.',
    ),
  text: type('string').describe('The plain text content of the comment.'),
  type: type("'COMMENT'").describe(
    "The type of the message, which is always 'COMMENT' for this component.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the comment was last updated, in ISO 8601 format.'),
})

export type PublicComment = typeof PublicCommentSchema.infer

export const PublicWelcomeMessageSchema = type({
  archived: type('boolean').describe(
    'A boolean indicating whether this welcome message is archived.',
  ),
  channelAccountId: type('string').describe(
    'The unique identifier for the channel account associated with this welcome message.',
  ),
  channelId: type('string').describe(
    'The unique identifier for the channel through which this welcome message is sent.',
  ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The unique identifier for the conversation thread to which this welcome message belongs.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this welcome message was created, in ISO 8601 format.'),
  createdBy: type('string').describe(
    'The identifier of the user or system that created this welcome message.',
  ),
  id: type('string').describe('The unique identifier for this welcome message.'),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe('An array of objects representing the recipients of this welcome message.'),
  'richText?': type('string').describe(
    'The rich text content of the welcome message, which may include formatting.',
  ),
  senders: type(PublicSenderSchema)
    .array()
    .describe('An array of objects representing the senders of this welcome message.'),
  text: type('string').describe('The plain text content of the welcome message.'),
  type: type("'WELCOME_MESSAGE'").describe(
    "A string indicating the type of message, which is 'WELCOME_MESSAGE' by default.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this welcome message was last updated, in ISO 8601 format.'),
})

export type PublicWelcomeMessage = typeof PublicWelcomeMessageSchema.infer

export const PublicAssignmentMessageSchema = type({
  archived: type('boolean').describe('A boolean indicating whether this message is archived.'),
  'assignedFrom?': type('string').describe(
    'The identifier of the actor from whom the conversation was assigned.',
  ),
  'assignedTo?': type('string').describe(
    'The identifier of the actor to whom the conversation is assigned.',
  ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The unique identifier of the conversation thread associated with this message.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this message was created, in ISO 8601 format.'),
  createdBy: type('string').describe('The identifier of the actor who created this message.'),
  id: type('string').describe('The unique identifier for this assignment message.'),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe(
      'An array of recipients involved in this message, each represented by a PublicRecipient object.',
    ),
  senders: type(PublicSenderSchema)
    .array()
    .describe(
      'An array of senders involved in this message, each represented by a PublicSender object.',
    ),
  type: type("'ASSIGNMENT'").describe("The type of message, which is 'ASSIGNMENT'."),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this message was last updated, in ISO 8601 format.'),
})

export type PublicAssignmentMessage = typeof PublicAssignmentMessageSchema.infer

export const PublicThreadStatusChangeSchema = type({
  archived: type('boolean').describe(
    'A boolean indicating whether this status change has been archived.',
  ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The unique identifier of the conversation thread whose status is being changed.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this status change was created, in ISO 8601 format.'),
  createdBy: type('string').describe(
    'The identifier of the user or system that created this status change.',
  ),
  id: type('string').describe('The unique identifier for this status change.'),
  newStatus: type("'CLOSED' | 'OPEN'").describe(
    "A string representing the new status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
  ),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe('An array of objects representing the recipients involved in this status change.'),
  senders: type(PublicSenderSchema)
    .array()
    .describe('An array of objects representing the senders involved in this status change.'),
  type: type("'THREAD_STATUS_CHANGE'").describe(
    "A string indicating the type of change. Defaults to 'THREAD_STATUS_CHANGE'.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this status change was last updated, in ISO 8601 format.'),
})

export type PublicThreadStatusChange = typeof PublicThreadStatusChangeSchema.infer

export const PublicThreadInboxChangeSchema = type({
  archived: type('boolean').describe(
    'A boolean indicating whether this inbox change event has been archived.',
  ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The unique identifier for the conversation thread associated with this inbox change.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this inbox change was created, in ISO 8601 format.'),
  createdBy: type('string').describe(
    'The identifier of the user or system that created this inbox change.',
  ),
  fromInboxId: type('string').describe(
    'The unique identifier of the inbox from which the thread is moved.',
  ),
  id: type('string').describe('The unique identifier for this inbox change event.'),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe(
      'An array of objects representing the recipients involved in the conversation thread.',
    ),
  senders: type(PublicSenderSchema)
    .array()
    .describe('An array of objects representing the senders involved in the conversation thread.'),
  toInboxId: type('string').describe(
    'The unique identifier of the inbox to which the thread is moved.',
  ),
  type: type("'THREAD_INBOX_CHANGE'").describe(
    "A string indicating the type of change, which is 'THREAD_INBOX_CHANGE'.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this inbox change was last updated, in ISO 8601 format.'),
})

export type PublicThreadInboxChange = typeof PublicThreadInboxChangeSchema.infer

export const CollectionResponsePublicMessageForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(
    type(
      type(
        type(
          type(type(PublicConversationsMessageSchema).or(PublicCommentSchema)).or(
            PublicWelcomeMessageSchema,
          ),
        ).or(PublicAssignmentMessageSchema),
      ).or(PublicThreadStatusChangeSchema),
    ).or(PublicThreadInboxChangeSchema),
  )
    .array()
    .describe(
      'An array of public messages, which can include various types such as conversations messages, comments, welcome messages, assignment messages, thread status changes, and thread inbox changes.',
    ),
})

export type CollectionResponsePublicMessageForwardPaging =
  typeof CollectionResponsePublicMessageForwardPagingSchema.infer

export const PublicThreadAssociationsSchema = type({
  'associatedTicketId?': type('string').describe(
    'The unique identifier for the associated ticket, represented as a string.',
  ),
})

export type PublicThreadAssociations = typeof PublicThreadAssociationsSchema.infer

export const PublicThreadSchema = type({
  archived: type('boolean').describe('A boolean indicating whether the thread is archived.'),
  'assignedTo?': type('string').describe(
    'The identifier of the user to whom the thread is assigned.',
  ),
  associatedContactId: type('string').describe(
    'The identifier of the contact associated with the thread.',
  ),
  'closedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the thread was closed, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the thread was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for the conversation thread.'),
  inboxId: type('string').describe('The identifier of the inbox where the thread is located.'),
  'latestMessageReceivedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the latest message was received, in ISO 8601 format.'),
  'latestMessageSentTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the latest message was sent, in ISO 8601 format.'),
  'latestMessageTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of the latest message in the thread, in ISO 8601 format.'),
  originalChannelAccountId: type('string').describe(
    'The identifier of the original channel account associated with the thread.',
  ),
  originalChannelId: type('string').describe(
    'The identifier of the original channel where the thread was initiated.',
  ),
  spam: type('boolean').describe('A boolean indicating whether the thread is marked as spam.'),
  status: type("'CLOSED' | 'OPEN'").describe(
    "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
  ),
  'threadAssociations?': PublicThreadAssociationsSchema,
})

export type PublicThread = typeof PublicThreadSchema.infer

export const CollectionResponsePublicThreadForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicThreadSchema)
    .array()
    .describe(
      'An array of PublicThread objects, representing the individual threads in the collection.',
    ),
})

export type CollectionResponsePublicThreadForwardPaging =
  typeof CollectionResponsePublicThreadForwardPagingSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string token used to identify the position before the current page in the pagination sequence.',
  ),
  'link?': type('string').describe('A string URL that links to the previous page of results.'),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const PublicChannelSchema = type({
  id: type('string').describe('The unique identifier for the channel, represented as a string.'),
  name: type('string').describe('The name of the channel, represented as a string.'),
})

export type PublicChannel = typeof PublicChannelSchema.infer

export const CollectionResponseWithTotalPublicChannelSchema = type({
  'paging?': PagingSchema,
  results: type(PublicChannelSchema)
    .array()
    .describe(
      'An array containing the public channel objects. Each item in the array is a reference to a PublicChannel schema.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of public channels available. It is an integer value.',
  ),
})

export type CollectionResponseWithTotalPublicChannel =
  typeof CollectionResponseWithTotalPublicChannelSchema.infer

export const PublicChannelAccountSchema = type({
  active: type('boolean').describe(
    'A boolean indicating whether the channel account is currently active.',
  ),
  archived: type('boolean').describe(
    'A boolean indicating whether the channel account is archived.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel account was archived, in ISO 8601 format.'),
  authorized: type('boolean').describe(
    'A boolean indicating whether the channel account is authorized.',
  ),
  channelId: type('string').describe(
    'The unique identifier for the channel associated with this account, represented as a string.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel account was created, in ISO 8601 format.'),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  id: type('string').describe(
    'The unique identifier for the channel account, represented as a string.',
  ),
  inboxId: type('string').describe(
    'The unique identifier for the inbox associated with this channel account, represented as a string.',
  ),
  name: type('string').describe('The name of the channel account, represented as a string.'),
})

export type PublicChannelAccount = typeof PublicChannelAccountSchema.infer

export const CollectionResponseWithTotalPublicChannelAccountSchema = type({
  'paging?': PagingSchema,
  results: type(PublicChannelAccountSchema)
    .array()
    .describe(
      'An array of public channel account objects, each containing details about a specific channel account.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of public channel accounts available. It is an integer value.',
  ),
})

export type CollectionResponseWithTotalPublicChannelAccount =
  typeof CollectionResponseWithTotalPublicChannelAccountSchema.infer

export const PublicInboxSchema = type({
  archived: type('boolean').describe('A boolean indicating whether the inbox is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the inbox was archived, in ISO 8601 format. This property is optional.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the inbox was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for the inbox. It is a string.'),
  name: type('string').describe('The name of the inbox. It is a string.'),
  type: type("'HELP_DESK' | 'INBOX'").describe(
    "The type of the inbox, which can be either 'INBOX' or 'HELP_DESK'.",
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the inbox was last updated, in ISO 8601 format.'),
})

export type PublicInbox = typeof PublicInboxSchema.infer

export const CollectionResponseWithTotalPublicInboxSchema = type({
  'paging?': PagingSchema,
  results: type(PublicInboxSchema)
    .array()
    .describe(
      'An array of public inbox objects, each representing a single inbox with its details.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of public inboxes available. It is an integer value.',
  ),
})

export type CollectionResponseWithTotalPublicInbox =
  typeof CollectionResponseWithTotalPublicInboxSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'Further information about the error, represented as an array of ErrorDetail objects.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. It is an object with string properties.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error. It is a string.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicFileEggSchema = type({
  fileId: type('string').describe('A string representing the unique identifier of the file.'),
  type: type("'FILE'").describe(
    "A string indicating the type of the component, which is always 'FILE'.",
  ),
})

export type PublicFileEgg = typeof PublicFileEggSchema.infer

export const PublicQuickRepliesEggSchema = type({
  quickReplies: type(QuickReplySchema)
    .array()
    .describe(
      'An array of QuickReply objects, each representing an individual quick reply option available to the user.',
    ),
  type: type("'QUICK_REPLIES'").describe(
    "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
  ),
})

export type PublicQuickRepliesEgg = typeof PublicQuickRepliesEggSchema.infer

export const PublicSocialMediaEggSchema = type({
  socialMetadata: SocialMetadataSchema,
  type: type("'SOCIAL_MEDIA_METADATA'").describe(
    "A string that specifies the type of the component. The default value is 'SOCIAL_MEDIA_METADATA'.",
  ),
})

export type PublicSocialMediaEgg = typeof PublicSocialMediaEggSchema.infer

export const PublicCommentEggSchema = type({
  attachments: type(
    type(type(PublicFileEggSchema).or(PublicQuickRepliesEggSchema)).or(PublicSocialMediaEggSchema),
  )
    .array()
    .describe(
      'An array of attachments associated with the comment. Each attachment can be a file, quick reply, or social media metadata.',
    ),
  'richText?': type('string').describe(
    'A string containing the rich text content of the comment, allowing for formatting.',
  ),
  text: type('string').describe('A string containing the plain text content of the comment.'),
  type: type("'COMMENT'").describe(
    "A string indicating the type of the object, which is 'COMMENT' by default.",
  ),
})

export type PublicCommentEgg = typeof PublicCommentEggSchema.infer

export const PublicRecipientEggSchema = type({
  'actorId?': type('string').describe(
    'The unique identifier for the actor, represented as a string.',
  ),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  deliveryIdentifiers: type(PublicDeliveryIdentifierSchema)
    .array()
    .describe(
      'An array of delivery identifiers, each represented by a PublicDeliveryIdentifier object, used to specify the methods or channels through which the recipient can receive messages.',
    ),
  'name?': type('string').describe('The name of the recipient, represented as a string.'),
  'recipientField?': type('string').describe(
    'A field associated with the recipient, represented as a string.',
  ),
})

export type PublicRecipientEgg = typeof PublicRecipientEggSchema.infer

export const PublicConversationsMessageEggSchema = type({
  attachments: type(
    type(type(PublicFileEggSchema).or(PublicQuickRepliesEggSchema)).or(PublicSocialMediaEggSchema),
  )
    .array()
    .describe(
      'An array of attachments associated with the message. Each attachment can be a file, quick reply, or social media metadata.',
    ),
  channelAccountId: type('string').describe(
    'A string representing the unique identifier of the channel account used to send the message.',
  ),
  channelId: type('string').describe(
    'A string representing the unique identifier of the channel through which the message is sent.',
  ),
  recipients: type(PublicRecipientEggSchema)
    .array()
    .describe('An array of recipient objects representing the intended recipients of the message.'),
  'richText?': type('string').describe('A string containing the rich text content of the message.'),
  senderActorId: type('string').describe(
    'A string representing the unique identifier of the sender actor.',
  ),
  'subject?': type('string').describe('A string representing the subject of the message.'),
  text: type('string').describe('A string containing the plain text content of the message.'),
  type: type("'MESSAGE'").describe(
    "A string indicating the type of message. The default value is 'MESSAGE'.",
  ),
})

export type PublicConversationsMessageEgg = typeof PublicConversationsMessageEggSchema.infer

export const PublicMessageSchema = type(
  type(
    type(
      type(type(PublicConversationsMessageSchema).or(PublicCommentSchema)).or(
        PublicWelcomeMessageSchema,
      ),
    ).or(PublicAssignmentMessageSchema),
  ).or(PublicThreadStatusChangeSchema),
).or(PublicThreadInboxChangeSchema)

export type PublicMessage = typeof PublicMessageSchema.infer

export const PublicMessageContentSchema = type({
  'richText?': type('string').describe(
    'A string representing the rich text content of the message, which may include formatting and other rich text features.',
  ),
  'text?': type('string').describe('A string representing the plain text content of the message.'),
})

export type PublicMessageContent = typeof PublicMessageContentSchema.infer

export const PublicMessageEggSchema = type(PublicConversationsMessageEggSchema).or(
  PublicCommentEggSchema,
)

export type PublicMessageEgg = typeof PublicMessageEggSchema.infer

export const PublicThreadAssignRequestSchema = type({
  actorId: type('string').describe(
    'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
  ),
})

export type PublicThreadAssignRequest = typeof PublicThreadAssignRequestSchema.infer

export const PublicThreadUpdateRequestSchema = type({
  'archived?': type('boolean').describe('A boolean indicating whether the thread is archived.'),
  'status?': type("'CLOSED' | 'OPEN'").describe(
    "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
  ),
})

export type PublicThreadUpdateRequest = typeof PublicThreadUpdateRequestSchema.infer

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
  query: { '~standard': type({ 'property?': 'string' })['~standard'] },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePublicActorSchema).or(BatchResponsePublicActorWithErrorsSchema)[
      '~standard'
    ],
  },
})

export const getConversationsConversations202609ActorsActorIdHandler = defineHandler({
  param: { '~standard': type({ actorId: 'string' })['~standard'] },
  query: { '~standard': type({ 'property?': 'string' })['~standard'] },
  response: { '~standard': PublicActorSchema['~standard'] },
})

export const getConversationsConversations202609ChannelAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'channelId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'inboxId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalPublicChannelAccountSchema['~standard'] },
})

export const getConversationsConversations202609ChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        channelAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': PublicChannelAccountSchema['~standard'] },
  })

export const getConversationsConversations202609ChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalPublicChannelSchema['~standard'] },
})

export const getConversationsConversations202609ChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PublicChannelSchema['~standard'] },
})

export const getConversationsConversations202609InboxesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalPublicInboxSchema['~standard'] },
})

export const getConversationsConversations202609InboxesInboxIdHandler = defineHandler({
  param: {
    '~standard': type({
      inboxId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PublicInboxSchema['~standard'] },
})

export const getConversationsConversations202609ThreadsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'associatedContactId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'associatedTicketId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'association?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'TICKET'[]"),
      'inboxId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'latestMessageTimestampAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'property?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'threadStatus?': "'CLOSED' | 'OPEN'",
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicThreadForwardPagingSchema['~standard'] },
})

export const getConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'association?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'TICKET'[]"),
      'property?': 'string',
    })['~standard'],
  },
  response: { '~standard': PublicThreadSchema['~standard'] },
})

export const deleteConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const patchConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PublicThreadUpdateRequestSchema['~standard'] },
  response: { '~standard': PublicThreadSchema['~standard'] },
})

export const putConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PublicThreadAssignRequestSchema['~standard'] },
  response: { '~standard': PublicThreadSchema['~standard'] },
})

export const deleteConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'property?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicMessageForwardPagingSchema['~standard'] },
})

export const postConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PublicMessageEggSchema['~standard'] },
  response: { '~standard': PublicMessageSchema['~standard'] },
})

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        messageId: 'string',
        threadId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: { '~standard': type({ 'property?': 'string' })['~standard'] },
    response: { '~standard': PublicMessageSchema['~standard'] },
  })

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        messageId: 'string',
        threadId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: { '~standard': type({ 'property?': 'string' })['~standard'] },
    response: { '~standard': PublicMessageContentSchema['~standard'] },
  })
