import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AgentActorSchema = z
  .object({
    avatar: z
      .string()
      .meta({
        description: 'A string representing the URL to the avatar image of the agent.',
        examples: [null],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'A string containing the email address of the agent.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the agent actor.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the agent.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('AGENT')
      .default('AGENT')
      .meta({
        description:
          "A string representing the type of actor, which is always 'AGENT' for this component.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AgentActor = z.infer<typeof AgentActorSchema>

export const BatchInputStringSchema = z
  .object({
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings that are required for the batch operation. Each item in the array is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const BotActorSchema = z
  .object({
    avatar: z
      .string()
      .meta({
        description: 'A string representing the URL of the avatar image for the bot actor.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the bot actor.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the bot actor.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('BOT')
      .default('BOT')
      .meta({
        description:
          "A string indicating the type of actor, which is always 'BOT' for this component.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BotActor = z.infer<typeof BotActorSchema>

export const IntegratorActorSchema = z
  .object({
    avatar: z
      .string()
      .meta({
        description:
          'A string containing the URL or identifier for the avatar image of the integrator actor.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the integrator actor.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'A string representing the name of the integrator actor.',
        examples: [null],
      }),
    type: z
      .literal('INTEGRATOR')
      .default('INTEGRATOR')
      .meta({
        description:
          "A string representing the type of actor, with the default value 'INTEGRATOR'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type IntegratorActor = z.infer<typeof IntegratorActorSchema>

export const SystemActorSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the system actor.',
        examples: [null],
      }),
    type: z
      .literal('SYSTEM')
      .default('SYSTEM')
      .meta({
        description:
          "A string that specifies the type of actor, which is 'SYSTEM' for this component.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SystemActor = z.infer<typeof SystemActorSchema>

export const VisitorActorSchema = z
  .object({
    avatar: z
      .string()
      .meta({
        description: "A string representing the URL of the visitor's avatar image.",
        examples: [null],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'A string containing the email address of the visitor.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the visitor actor.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string containing the name of the visitor.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('VISITOR')
      .default('VISITOR')
      .meta({
        description:
          "A string indicating the type of actor, which is 'VISITOR' for this component.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type VisitorActor = z.infer<typeof VisitorActorSchema>

export const EmailActorSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'A string containing the email address associated with the actor.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the email actor.',
        examples: [null],
      }),
    type: z
      .literal('EMAIL')
      .default('EMAIL')
      .meta({
        description: "A string representing the type of actor, which defaults to 'EMAIL'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type EmailActor = z.infer<typeof EmailActorSchema>

export const LlmActorSchema = z
  .object({
    avatar: z
      .string()
      .meta({
        description: 'A string representing the URL of the avatar image for the LLM actor.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for the LLM actor, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the LLM actor, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('LLM')
      .default('LLM')
      .meta({
        description:
          "A string indicating the type of actor, which is always 'LLM' for this component.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type LlmActor = z.infer<typeof LlmActorSchema>

export const PublicActorSchema = z
  .xor([
    AgentActorSchema,
    BotActorSchema,
    IntegratorActorSchema,
    SystemActorSchema,
    VisitorActorSchema,
    EmailActorSchema,
    LlmActorSchema,
  ])
  .meta({ examples: [null] })

export type PublicActor = z.infer<typeof PublicActorSchema>

export const BatchResponsePublicActorSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to their corresponding URIs, which may provide additional information or resources related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicActorSchema)
      .meta({
        description:
          'An array of PublicActor objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicActor = z.infer<typeof BatchResponsePublicActorSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail.', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string indicating the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, with properties as arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects, providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs with documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({ description: 'A string containing the error message.', examples: [null] }),
    status: z
      .string()
      .meta({ description: 'The status of the error as a string.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponsePublicActorWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing key-value pairs of link names to their associated URIs.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicActorSchema)
      .meta({
        description:
          'An array of PublicActor objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicActorWithErrors = z.infer<
  typeof BatchResponsePublicActorWithErrorsSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used to fetch the next set of results in a paginated response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string containing the URL link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const PublicFileSchema = z
  .object({
    fileId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the file.',
        examples: [null],
      }),
    fileUsageType: z
      .enum(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING'])
      .meta({
        description:
          "A string indicating the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the file.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('FILE')
      .default('FILE')
      .meta({
        description: "A string indicating the type of the object, which is 'FILE' by default.",
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'A string representing the URL where the file can be accessed.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicFile = z.infer<typeof PublicFileSchema>

export const PublicLocationSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'A string providing the address of the location.', examples: [null] })
      .exactOptional(),
    latitude: z
      .number()
      .meta({ description: 'A number indicating the latitude of the location.', examples: [null] }),
    longitude: z
      .number()
      .meta({
        description: 'A number indicating the longitude of the location.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the location.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('LOCATION')
      .default('LOCATION')
      .meta({
        description:
          "A string representing the type of the component, which is 'LOCATION' by default.",
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'A string containing a URL associated with the location.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicLocation = z.infer<typeof PublicLocationSchema>

export const ContactAddressSchema = z
  .object({
    city: z
      .string()
      .meta({
        description:
          'The city where the contact is located. It is a string representing the city name.',
        examples: [null],
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'The country where the contact is located. It is a string representing the country name.',
        examples: [null],
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The code representing the country of the contact. It is a string, typically an ISO 3166-1 alpha-2 country code.',
        examples: [null],
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'The state or region where the contact is located. It is a string representing the state or region name.',
        examples: [null],
      })
      .exactOptional(),
    street: z
      .string()
      .meta({
        description:
          'The street address of the contact. It is a string representing the street name and number.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['HOME', 'WORK'])
      .meta({
        description: "The type of address, indicating whether it is a 'HOME' or 'WORK' address.",
        examples: [null],
      })
      .exactOptional(),
    zip: z
      .string()
      .meta({
        description:
          "The postal code for the contact's address. It is a string representing the ZIP or postal code.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactAddress = z.infer<typeof ContactAddressSchema>

export const ContactEmailSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'The email address of the contact. This is a required field.',
        examples: [null],
      }),
    type: z
      .enum(['HOME', 'WORK'])
      .meta({
        description: "The type of email address, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactEmail = z.infer<typeof ContactEmailSchema>

export const ContactNameSchema = z
  .object({
    firstName: z
      .string()
      .meta({
        description: 'A string representing the first name of the contact.',
        examples: [null],
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description: 'A string representing the last name of the contact.',
        examples: [null],
      })
      .exactOptional(),
    middleName: z
      .string()
      .meta({
        description: 'An optional string representing the middle name of the contact.',
        examples: [null],
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          "An optional string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
        examples: [null],
      })
      .exactOptional(),
    suffix: z
      .string()
      .meta({
        description:
          "An optional string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactName = z.infer<typeof ContactNameSchema>

export const ContactOrgSchema = z
  .object({
    company: z
      .string()
      .meta({
        description: 'The name of the company the contact is associated with.',
        examples: [null],
      })
      .exactOptional(),
    department: z
      .string()
      .meta({
        description: 'The department within the company where the contact works.',
        examples: [null],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The professional title or position held by the contact within the company.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactOrg = z.infer<typeof ContactOrgSchema>

export const ContactPhoneSchema = z
  .object({
    phone: z
      .string()
      .meta({
        description: 'The phone number associated with the contact. This is a required field.',
        examples: [null],
      }),
    type: z
      .enum(['CELL', 'HOME', 'MAIN', 'WORK'])
      .meta({
        description: "The type of phone, which can be 'CELL', 'MAIN', 'HOME', or 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactPhone = z.infer<typeof ContactPhoneSchema>

export const ContactUrlSchema = z
  .object({
    type: z
      .enum(['HOME', 'WORK'])
      .meta({
        description: "The type of URL, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The actual URL string associated with the contact.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContactUrl = z.infer<typeof ContactUrlSchema>

export const ContactProfileSchema = z
  .object({
    addresses: z
      .array(ContactAddressSchema)
      .meta({
        description:
          'An array of addresses associated with the contact, where each address includes type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
        examples: [null],
      }),
    emails: z
      .array(ContactEmailSchema)
      .meta({
        description:
          'An array of email addresses associated with the contact, where each email includes type (e.g., HOME, WORK) and the email address itself.',
        examples: [null],
      }),
    name: ContactNameSchema.exactOptional(),
    org: ContactOrgSchema.exactOptional(),
    phones: z
      .array(ContactPhoneSchema)
      .meta({
        description:
          'An array of phone numbers associated with the contact, where each phone number includes type (e.g., CELL, MAIN, HOME, WORK) and the phone number itself.',
        examples: [null],
      }),
    urls: z
      .array(ContactUrlSchema)
      .meta({
        description:
          'An array of URLs associated with the contact, where each URL includes type (e.g., HOME, WORK) and the URL itself.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContactProfile = z.infer<typeof ContactProfileSchema>

export const PublicContactSchema = z
  .object({
    contactProfile: ContactProfileSchema,
    type: z
      .literal('CONTACT')
      .default('CONTACT')
      .meta({
        description: "A string indicating the type of the object, which is 'CONTACT' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicContact = z.infer<typeof PublicContactSchema>

export const PublicUnsupportedContentSchema = z
  .object({
    type: z
      .literal('UNSUPPORTED_CONTENT')
      .default('UNSUPPORTED_CONTENT')
      .meta({
        description:
          "A string indicating the type of content. The default value is 'UNSUPPORTED_CONTENT', and it must be 'UNSUPPORTED_CONTENT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicUnsupportedContent = z.infer<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = z
  .object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the ID of a file associated with the message header, formatted as an int64.',
        examples: [null],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'A string containing the text content of the message header.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('MESSAGE_HEADER')
      .default('MESSAGE_HEADER')
      .meta({
        description:
          "A string indicating the type of the message header. The default and only valid value is 'MESSAGE_HEADER'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMessageHeader = z.infer<typeof PublicMessageHeaderSchema>

export const QuickReplySchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'A human-readable label for the quick reply, displayed to the user.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The actual content or data of the quick reply, represented as a string.',
        examples: [null],
      }),
    valueType: z
      .enum(['TEXT', 'URL'])
      .meta({
        description: "Indicates the type of the value, which can be either 'TEXT' or 'URL'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type QuickReply = z.infer<typeof QuickReplySchema>

export const PublicQuickRepliesSchema = z
  .object({
    allowMultiSelect: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the user can select multiple quick replies at once.',
        examples: [null],
      }),
    allowUserInput: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
        examples: [null],
      }),
    quickReplies: z
      .array(QuickReplySchema)
      .meta({
        description:
          'An array of QuickReply objects, each representing a single quick reply option available to the user.',
        examples: [null],
      }),
    type: z
      .literal('QUICK_REPLIES')
      .default('QUICK_REPLIES')
      .meta({
        description:
          "A string indicating the type of the component, with a default value of 'QUICK_REPLIES'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicQuickReplies = z.infer<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = z
  .object({
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the ID of the content associated with the template. This is a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    crmObjectIds: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An object that maps CRM object names to their respective IDs, where each ID is a 64-bit integer.',
        examples: [null],
      }),
    mappedTemplateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs where each key is a parameter name and each value is a string representing the parameter value.',
        examples: [null],
      }),
    rootMicId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the root MIC ID associated with the template. This is a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('WHATSAPP_TEMPLATE_METADATA')
      .default('WHATSAPP_TEMPLATE_METADATA')
      .meta({
        description:
          "A string representing the type of the metadata, which is always 'WHATSAPP_TEMPLATE_METADATA'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicWhatsAppTemplateMetadata = z.infer<typeof PublicWhatsAppTemplateMetadataSchema>

export const SocialMetadataSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the media content.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier for the media.', examples: [null] })
      .exactOptional(),
    mediaTitle: z
      .string()
      .meta({ description: 'The title of the media content.', examples: [null] })
      .exactOptional(),
    mediaType: z
      .enum([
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
      ])
      .meta({
        description:
          "The type of media represented, such as 'PHOTO', 'VIDEO', 'CAROUSEL', etc. This is a required field.",
        examples: [null],
      }),
    mediaUrl: z
      .string()
      .meta({ description: 'The URL where the media can be accessed.', examples: [null] })
      .exactOptional(),
    mediaUrlString: z
      .string()
      .meta({ description: 'A string representing the URL of the media.', examples: [null] })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'The URL of the thumbnail image for the media.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SocialMetadata = z.infer<typeof SocialMetadataSchema>

export const PublicSocialMetadataAttachmentSchema = z
  .object({
    socialMetadata: SocialMetadataSchema,
    type: z
      .literal('SOCIAL_MEDIA_METADATA')
      .default('SOCIAL_MEDIA_METADATA')
      .meta({
        description:
          "A string indicating the type of metadata, which is always 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSocialMetadataAttachment = z.infer<typeof PublicSocialMetadataAttachmentSchema>

export const PublicClientSchema = z
  .object({
    clientType: z
      .enum(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN'])
      .meta({
        description:
          "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
        examples: [null],
      }),
    integrationAppId: z
      .int32()
      .meta({
        description:
          'An optional identifier for the integration application associated with the client. It is an integer value.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicClient = z.infer<typeof PublicClientSchema>

export const PublicDeliveryIdentifierSchema = z
  .object({
    type: z
      .enum(['CHANNEL_SPECIFIC_OPAQUE_ID', 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE'])
      .meta({
        description:
          "A string indicating the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'A string representing the actual value of the delivery identifier, such as an email address or phone number.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicDeliveryIdentifier = z.infer<typeof PublicDeliveryIdentifierSchema>

export const PublicRecipientSchema = z
  .object({
    actorId: z
      .string()
      .meta({
        description: 'The unique identifier for the actor, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: z
      .string()
      .meta({
        description: 'The name of the recipient, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    recipientField: z
      .string()
      .meta({
        description: 'A string representing a specific field related to the recipient.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicRecipient = z.infer<typeof PublicRecipientSchema>

export const PublicSenderSchema = z
  .object({
    actorId: z
      .string()
      .meta({
        description: 'The unique identifier for the sender, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the sender, represented as a string.', examples: [null] })
      .exactOptional(),
    senderField: z
      .string()
      .meta({
        description: 'A string field associated with the sender, purpose unspecified.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSender = z.infer<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description:
          'A string containing a description of the error encountered during message processing.',
        examples: [null],
      })
      .exactOptional(),
    errorMessageTokens: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMessageFailureDetails = z.infer<typeof PublicMessageFailureDetailsSchema>

export const PublicMessageStatusSchema = z
  .object({
    failureDetails: PublicMessageFailureDetailsSchema.exactOptional(),
    statusType: z
      .enum(['FAILED', 'READ', 'RECEIVED', 'SENT'])
      .meta({
        description:
          "The type of status for the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMessageStatus = z.infer<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this message is archived.',
        examples: [null],
      }),
    attachments: z
      .array(
        z
          .xor([
            PublicFileSchema,
            PublicLocationSchema,
            PublicContactSchema,
            PublicUnsupportedContentSchema,
            PublicMessageHeaderSchema,
            PublicQuickRepliesSchema,
            PublicWhatsAppTemplateMetadataSchema,
            PublicSocialMetadataAttachmentSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of attachments included with this message, which can be of various types such as files, locations, or social media metadata.',
        examples: [null],
      }),
    channelAccountId: z
      .string()
      .meta({
        description: 'The identifier of the channel account associated with this message.',
        examples: [null],
      }),
    channelId: z
      .string()
      .meta({
        description: 'The identifier of the channel through which this message was sent.',
        examples: [null],
      }),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description: 'The identifier of the conversation thread to which this message belongs.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this message was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the actor who created this message.',
        examples: [null],
      }),
    direction: z
      .enum(['INCOMING', 'OUTGOING'])
      .meta({
        description:
          "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this message.', examples: [null] }),
    inReplyToId: z
      .string()
      .meta({
        description:
          'The identifier of the message to which this message is a reply, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description:
          'An array of recipients of this message, each represented as a PublicRecipient object.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description: 'The rich text content of the message, which may include formatting.',
        examples: [null],
      })
      .exactOptional(),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description:
          'An array of senders involved in this message, each represented as a PublicSender object.',
        examples: [null],
      }),
    status: PublicMessageStatusSchema.exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the message, if applicable.', examples: [null] })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The plain text content of the message.', examples: [null] }),
    truncationStatus: z
      .enum(['NOT_TRUNCATED', 'TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY'])
      .meta({
        description:
          "Indicates the truncation status of the message content, with possible values being 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', or 'TRUNCATED'.",
        examples: [null],
      }),
    type: z
      .literal('MESSAGE')
      .default('MESSAGE')
      .meta({
        description: "The type of the message, which is always 'MESSAGE'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this message was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicConversationsMessage = z.infer<typeof PublicConversationsMessageSchema>

export const PublicCommentSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the comment is archived.',
        examples: [null],
      }),
    attachments: z
      .array(
        z
          .xor([
            PublicFileSchema,
            PublicLocationSchema,
            PublicContactSchema,
            PublicUnsupportedContentSchema,
            PublicMessageHeaderSchema,
            PublicQuickRepliesSchema,
            PublicWhatsAppTemplateMetadataSchema,
            PublicSocialMetadataAttachmentSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of attachments associated with the comment, which can include files, locations, contacts, and other types of content.',
        examples: [null],
      }),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description:
          'The unique identifier of the conversation thread to which this comment belongs.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the comment was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the user who created the comment.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the comment.', examples: [null] }),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description:
          'An array of recipients associated with the comment, each represented by a PublicRecipient object.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description: 'The rich text content of the comment, which may include formatting.',
        examples: [null],
      }),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description:
          'An array of senders associated with the comment, each represented by a PublicSender object.',
        examples: [null],
      }),
    text: z
      .string()
      .meta({ description: 'The plain text content of the comment.', examples: [null] }),
    type: z
      .literal('COMMENT')
      .default('COMMENT')
      .meta({
        description: "The type of the message, which is always 'COMMENT' for this component.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the comment was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicComment = z.infer<typeof PublicCommentSchema>

export const PublicWelcomeMessageSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this welcome message is archived.',
        examples: [null],
      }),
    channelAccountId: z
      .string()
      .meta({
        description:
          'The unique identifier for the channel account associated with this welcome message.',
        examples: [null],
      }),
    channelId: z
      .string()
      .meta({
        description:
          'The unique identifier for the channel through which this welcome message is sent.',
        examples: [null],
      }),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description:
          'The unique identifier for the conversation thread to which this welcome message belongs.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this welcome message was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the user or system that created this welcome message.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this welcome message.', examples: [null] }),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description: 'An array of objects representing the recipients of this welcome message.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description: 'The rich text content of the welcome message, which may include formatting.',
        examples: [null],
      })
      .exactOptional(),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description: 'An array of objects representing the senders of this welcome message.',
        examples: [null],
      }),
    text: z
      .string()
      .meta({ description: 'The plain text content of the welcome message.', examples: [null] }),
    type: z
      .literal('WELCOME_MESSAGE')
      .default('WELCOME_MESSAGE')
      .meta({
        description:
          "A string indicating the type of message, which is 'WELCOME_MESSAGE' by default.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this welcome message was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicWelcomeMessage = z.infer<typeof PublicWelcomeMessageSchema>

export const PublicAssignmentMessageSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this message is archived.',
        examples: [null],
      }),
    assignedFrom: z
      .string()
      .meta({
        description: 'The identifier of the actor from whom the conversation was assigned.',
        examples: [null],
      })
      .exactOptional(),
    assignedTo: z
      .string()
      .meta({
        description: 'The identifier of the actor to whom the conversation is assigned.',
        examples: [null],
      })
      .exactOptional(),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description:
          'The unique identifier of the conversation thread associated with this message.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this message was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the actor who created this message.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this assignment message.',
        examples: [null],
      }),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description:
          'An array of recipients involved in this message, each represented by a PublicRecipient object.',
        examples: [null],
      }),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description:
          'An array of senders involved in this message, each represented by a PublicSender object.',
        examples: [null],
      }),
    type: z
      .literal('ASSIGNMENT')
      .default('ASSIGNMENT')
      .meta({ description: "The type of message, which is 'ASSIGNMENT'.", examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this message was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicAssignmentMessage = z.infer<typeof PublicAssignmentMessageSchema>

export const PublicThreadStatusChangeSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this status change has been archived.',
        examples: [null],
      }),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description:
          'The unique identifier of the conversation thread whose status is being changed.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this status change was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the user or system that created this status change.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this status change.', examples: [null] }),
    newStatus: z
      .enum(['CLOSED', 'OPEN'])
      .meta({
        description:
          "A string representing the new status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        examples: [null],
      }),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description:
          'An array of objects representing the recipients involved in this status change.',
        examples: [null],
      }),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description: 'An array of objects representing the senders involved in this status change.',
        examples: [null],
      }),
    type: z
      .literal('THREAD_STATUS_CHANGE')
      .default('THREAD_STATUS_CHANGE')
      .meta({
        description: "A string indicating the type of change. Defaults to 'THREAD_STATUS_CHANGE'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this status change was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicThreadStatusChange = z.infer<typeof PublicThreadStatusChangeSchema>

export const PublicThreadInboxChangeSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this inbox change event has been archived.',
        examples: [null],
      }),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description:
          'The unique identifier for the conversation thread associated with this inbox change.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this inbox change was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the user or system that created this inbox change.',
        examples: [null],
      }),
    fromInboxId: z
      .string()
      .meta({
        description: 'The unique identifier of the inbox from which the thread is moved.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this inbox change event.',
        examples: [null],
      }),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description:
          'An array of objects representing the recipients involved in the conversation thread.',
        examples: [null],
      }),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description:
          'An array of objects representing the senders involved in the conversation thread.',
        examples: [null],
      }),
    toInboxId: z
      .string()
      .meta({
        description: 'The unique identifier of the inbox to which the thread is moved.',
        examples: [null],
      }),
    type: z
      .literal('THREAD_INBOX_CHANGE')
      .default('THREAD_INBOX_CHANGE')
      .meta({
        description: "A string indicating the type of change, which is 'THREAD_INBOX_CHANGE'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this inbox change was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicThreadInboxChange = z.infer<typeof PublicThreadInboxChangeSchema>

export const CollectionResponsePublicMessageForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(
        z
          .xor([
            PublicConversationsMessageSchema,
            PublicCommentSchema,
            PublicWelcomeMessageSchema,
            PublicAssignmentMessageSchema,
            PublicThreadStatusChangeSchema,
            PublicThreadInboxChangeSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of public messages, which can include various types such as conversations messages, comments, welcome messages, assignment messages, thread status changes, and thread inbox changes.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicMessageForwardPaging = z.infer<
  typeof CollectionResponsePublicMessageForwardPagingSchema
>

export const PublicThreadAssociationsSchema = z
  .object({
    associatedTicketId: z
      .string()
      .meta({
        description: 'The unique identifier for the associated ticket, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicThreadAssociations = z.infer<typeof PublicThreadAssociationsSchema>

export const PublicThreadSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the thread is archived.',
        examples: [null],
      }),
    assignedTo: z
      .string()
      .meta({
        description: 'The identifier of the user to whom the thread is assigned.',
        examples: [null],
      })
      .exactOptional(),
    associatedContactId: z
      .string()
      .meta({
        description: 'The identifier of the contact associated with the thread.',
        examples: [null],
      }),
    closedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the thread was closed, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the thread was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the conversation thread.',
        examples: [null],
      }),
    inboxId: z
      .string()
      .meta({
        description: 'The identifier of the inbox where the thread is located.',
        examples: [null],
      }),
    latestMessageReceivedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the latest message was received, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    latestMessageSentTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the latest message was sent, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    latestMessageTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of the latest message in the thread, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    originalChannelAccountId: z
      .string()
      .meta({
        description: 'The identifier of the original channel account associated with the thread.',
        examples: [null],
      }),
    originalChannelId: z
      .string()
      .meta({
        description: 'The identifier of the original channel where the thread was initiated.',
        examples: [null],
      }),
    spam: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the thread is marked as spam.',
        examples: [null],
      }),
    status: z
      .enum(['CLOSED', 'OPEN'])
      .meta({
        description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        examples: [null],
      }),
    threadAssociations: PublicThreadAssociationsSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicThread = z.infer<typeof PublicThreadSchema>

export const CollectionResponsePublicThreadForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicThreadSchema)
      .meta({
        description:
          'An array of PublicThread objects, representing the individual threads in the collection.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicThreadForwardPaging = z.infer<
  typeof CollectionResponsePublicThreadForwardPagingSchema
>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string token used to identify the position before the current page in the pagination sequence.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that links to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const PublicChannelSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the channel, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the channel, represented as a string.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicChannel = z.infer<typeof PublicChannelSchema>

export const CollectionResponseWithTotalPublicChannelSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicChannelSchema)
      .meta({
        description:
          'An array containing the public channel objects. Each item in the array is a reference to a PublicChannel schema.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of public channels available. It is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicChannel = z.infer<
  typeof CollectionResponseWithTotalPublicChannelSchema
>

export const PublicChannelAccountSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is currently active.',
        examples: [null],
      }),
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel account was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    authorized: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is authorized.',
        examples: [null],
      }),
    channelId: z
      .string()
      .meta({
        description:
          'The unique identifier for the channel associated with this account, represented as a string.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel account was created, in ISO 8601 format.',
        examples: [null],
      }),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the channel account, represented as a string.',
        examples: [null],
      }),
    inboxId: z
      .string()
      .meta({
        description:
          'The unique identifier for the inbox associated with this channel account, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the channel account, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicChannelAccount = z.infer<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicChannelAccountSchema)
      .meta({
        description:
          'An array of public channel account objects, each containing details about a specific channel account.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'The total number of public channel accounts available. It is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicChannelAccount = z.infer<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicInboxSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the inbox is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the inbox was archived, in ISO 8601 format. This property is optional.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the inbox was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the inbox. It is a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the inbox. It is a string.', examples: [null] }),
    type: z
      .enum(['HELP_DESK', 'INBOX'])
      .meta({
        description: "The type of the inbox, which can be either 'INBOX' or 'HELP_DESK'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the inbox was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicInbox = z.infer<typeof PublicInboxSchema>

export const CollectionResponseWithTotalPublicInboxSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicInboxSchema)
      .meta({
        description:
          'An array of public inbox objects, each representing a single inbox with its details.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of public inboxes available. It is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicInbox = z.infer<
  typeof CollectionResponseWithTotalPublicInboxSchema
>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. It is an object with string properties.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PublicFileEggSchema = z
  .object({
    fileId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the file.',
        examples: [null],
      }),
    type: z
      .literal('FILE')
      .default('FILE')
      .meta({
        description: "A string indicating the type of the component, which is always 'FILE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicFileEgg = z.infer<typeof PublicFileEggSchema>

export const PublicQuickRepliesEggSchema = z
  .object({
    quickReplies: z
      .array(QuickReplySchema)
      .meta({
        description:
          'An array of QuickReply objects, each representing an individual quick reply option available to the user.',
        examples: [null],
      }),
    type: z
      .literal('QUICK_REPLIES')
      .default('QUICK_REPLIES')
      .meta({
        description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicQuickRepliesEgg = z.infer<typeof PublicQuickRepliesEggSchema>

export const PublicSocialMediaEggSchema = z
  .object({
    socialMetadata: SocialMetadataSchema,
    type: z
      .literal('SOCIAL_MEDIA_METADATA')
      .default('SOCIAL_MEDIA_METADATA')
      .meta({
        description:
          "A string that specifies the type of the component. The default value is 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSocialMediaEgg = z.infer<typeof PublicSocialMediaEggSchema>

export const PublicCommentEggSchema = z
  .object({
    attachments: z
      .array(
        z
          .xor([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of attachments associated with the comment. Each attachment can be a file, quick reply, or social media metadata.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description:
          'A string containing the rich text content of the comment, allowing for formatting.',
        examples: [null],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'A string containing the plain text content of the comment.',
        examples: [null],
      }),
    type: z
      .literal('COMMENT')
      .default('COMMENT')
      .meta({
        description: "A string indicating the type of the object, which is 'COMMENT' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCommentEgg = z.infer<typeof PublicCommentEggSchema>

export const PublicRecipientEggSchema = z
  .object({
    actorId: z
      .string()
      .meta({
        description: 'The unique identifier for the actor, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    deliveryIdentifiers: z
      .array(PublicDeliveryIdentifierSchema)
      .meta({
        description:
          'An array of delivery identifiers, each represented by a PublicDeliveryIdentifier object, used to specify the methods or channels through which the recipient can receive messages.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the recipient, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    recipientField: z
      .string()
      .meta({
        description: 'A field associated with the recipient, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicRecipientEgg = z.infer<typeof PublicRecipientEggSchema>

export const PublicConversationsMessageEggSchema = z
  .object({
    attachments: z
      .array(
        z
          .xor([PublicFileEggSchema, PublicQuickRepliesEggSchema, PublicSocialMediaEggSchema])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of attachments associated with the message. Each attachment can be a file, quick reply, or social media metadata.',
        examples: [null],
      }),
    channelAccountId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the channel account used to send the message.',
        examples: [null],
      }),
    channelId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the channel through which the message is sent.',
        examples: [null],
      }),
    recipients: z
      .array(PublicRecipientEggSchema)
      .meta({
        description:
          'An array of recipient objects representing the intended recipients of the message.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description: 'A string containing the rich text content of the message.',
        examples: [null],
      })
      .exactOptional(),
    senderActorId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the sender actor.',
        examples: [null],
      }),
    subject: z
      .string()
      .meta({ description: 'A string representing the subject of the message.', examples: [null] })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'A string containing the plain text content of the message.',
        examples: [null],
      }),
    type: z
      .literal('MESSAGE')
      .default('MESSAGE')
      .meta({
        description: "A string indicating the type of message. The default value is 'MESSAGE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicConversationsMessageEgg = z.infer<typeof PublicConversationsMessageEggSchema>

export const PublicMessageSchema = z
  .xor([
    PublicConversationsMessageSchema,
    PublicCommentSchema,
    PublicWelcomeMessageSchema,
    PublicAssignmentMessageSchema,
    PublicThreadStatusChangeSchema,
    PublicThreadInboxChangeSchema,
  ])
  .meta({ examples: [null] })

export type PublicMessage = z.infer<typeof PublicMessageSchema>

export const PublicMessageContentSchema = z
  .object({
    richText: z
      .string()
      .meta({
        description:
          'A string representing the rich text content of the message, which may include formatting and other rich text features.',
        examples: [null],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'A string representing the plain text content of the message.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicMessageContent = z.infer<typeof PublicMessageContentSchema>

export const PublicMessageEggSchema = z
  .xor([PublicConversationsMessageEggSchema, PublicCommentEggSchema])
  .meta({ examples: [null] })

export type PublicMessageEgg = z.infer<typeof PublicMessageEggSchema>

export const PublicThreadAssignRequestSchema = z
  .object({
    actorId: z
      .string()
      .meta({
        description:
          'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicThreadAssignRequest = z.infer<typeof PublicThreadAssignRequestSchema>

export const PublicThreadUpdateRequestSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the thread is archived.',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['CLOSED', 'OPEN'])
      .meta({
        description: "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicThreadUpdateRequest = z.infer<typeof PublicThreadUpdateRequestSchema>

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
  query: z.object({
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([BatchResponsePublicActorSchema, BatchResponsePublicActorWithErrorsSchema]),
})

export const getConversationsConversations202609ActorsActorIdHandler = defineHandler({
  param: z.object({ actorId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicActorSchema,
})

export const getConversationsConversations202609ChannelAccountsHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    channelId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    defaultPageLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    inboxId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicChannelAccountSchema,
})

export const getConversationsConversations202609ChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: z.object({
      channelAccountId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    query: z.object({
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: PublicChannelAccountSchema,
  })

export const getConversationsConversations202609ChannelsHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    defaultPageLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicChannelSchema,
})

export const getConversationsConversations202609ChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: PublicChannelSchema,
})

export const getConversationsConversations202609InboxesHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    defaultPageLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicInboxSchema,
})

export const getConversationsConversations202609InboxesInboxIdHandler = defineHandler({
  param: z.object({
    inboxId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicInboxSchema,
})

export const getConversationsConversations202609ThreadsHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    associatedContactId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    associatedTicketId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    association: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('TICKET').meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    inboxId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    latestMessageTimestampAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    threadStatus: z
      .enum(['CLOSED', 'OPEN'])
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicThreadForwardPagingSchema,
})

export const getConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    association: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('TICKET').meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicThreadSchema,
})

export const deleteConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const patchConversationsConversations202609ThreadsThreadIdHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: PublicThreadUpdateRequestSchema,
  response: PublicThreadSchema,
})

export const putConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  json: PublicThreadAssignRequestSchema,
  response: PublicThreadSchema,
})

export const deleteConversationsConversations202609ThreadsThreadIdAssigneeHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const getConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicMessageForwardPagingSchema,
})

export const postConversationsConversations202609ThreadsThreadIdMessagesHandler = defineHandler({
  param: z.object({
    threadId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  json: PublicMessageEggSchema,
  response: PublicMessageSchema,
})

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdHandler =
  defineHandler({
    param: z.object({
      messageId: z.string().meta({ examples: [null] }),
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    query: z.object({
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: PublicMessageSchema,
  })

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentHandler =
  defineHandler({
    param: z.object({
      messageId: z.string().meta({ examples: [null] }),
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    query: z.object({
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: PublicMessageContentSchema,
  })
