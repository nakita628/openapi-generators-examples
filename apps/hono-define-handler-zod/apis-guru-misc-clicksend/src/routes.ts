import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptableImportFieldsSchema = z.any()

export type AcceptableImportFields = z.infer<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = z.any()

export type AccountActivation = z.infer<typeof AccountActivationSchema>

export const AccountCollectionSchema = z.any()

export type AccountCollection = z.infer<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = z.any()

export type AllowedFromEmailAddresses = z.infer<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = z.any()

export type BuyDedicatedNumber = z.infer<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = z.any()

export type CSVImportFilePreview = z.infer<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = z.any()

export type CalculatePrice = z.infer<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = z.any()

export type CalculatePriceForSMSCampaign = z.infer<typeof CalculatePriceForSMSCampaignSchema>

export const CalculatePricingSchema = z.any()

export type CalculatePricing = z.infer<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = z.any()

export type CancelScheduledMessages = z.infer<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = z.any()

export type CancelVoiceCalls = z.infer<typeof CancelVoiceCallsSchema>

export const ContactSchema = z.any()

export type Contact = z.infer<typeof ContactSchema>

export const ContactCollectionSchema = z.any()

export type ContactCollection = z.infer<typeof ContactCollectionSchema>

export const ContactListSchema = z.any()

export type ContactList = z.infer<typeof ContactListSchema>

export const ContactListCollectionSchema = z.any()

export type ContactListCollection = z.infer<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = z.any()

export type ContactSuggestions = z.infer<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = z.any()

export type CountryCollection = z.infer<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = z.any()

export type CreateSMSCampaign = z.infer<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = z.any()

export type CreditCardInfo = z.infer<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = z.any()

export type DeliveryIssues = z.infer<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = z.any()

export type DeliveryReceipts = z.infer<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = z.any()

export type DetectAddress = z.infer<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = z.any()

export type DirectMailCampaign = z.infer<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = z.any()

export type EmailToSMSAllowedAddress = z.infer<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = z.any()

export type EmailToSMSAllowedAddressObject = z.infer<typeof EmailToSMSAllowedAddressObjectSchema>

export const EmailCampaignsSchema = z.any()

export type EmailCampaigns = z.infer<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = z.any()

export type EmailDeliveryReceiptRules = z.infer<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = z.any()

export type ExistingSMSCampaigns = z.infer<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = z.any()

export type ExportContacts = z.infer<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = z.any()

export type ExportPostLetterHistory = z.infer<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = z.any()

export type ExportPostcardHistory = z.infer<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = z.any()

export type FaxDeliveryReceiptRules = z.infer<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = z.any()

export type FaxHistory = z.infer<typeof FaxHistorySchema>

export const ForgotPasswordSchema = z.any()

export type ForgotPassword = z.infer<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = z.any()

export type ForgotUsername = z.infer<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = z.any()

export type GetCountryPricing = z.infer<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = z.any()

export type GetPostLetterHistory = z.infer<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = z.any()

export type GetPostcardHistory = z.infer<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = z.any()

export type GetSMSStatistics = z.infer<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = z.any()

export type GetVoiceStatistics = z.infer<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = z.any()

export type GetAllDedicatedNumbers = z.infer<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = z.any()

export type ImportContacts = z.infer<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = z.any()

export type InboundFaxRules = z.infer<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = z.any()

export type InboundMMS = z.infer<typeof InboundMMSSchema>

export const InboundSMSSchema = z.any()

export type InboundSMS = z.infer<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = z.any()

export type InboundSMSRules = z.infer<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = z.any()

export type MMSHistory = z.infer<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = z.any()

export type MasterTemplateCategories = z.infer<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = z.any()

export type MasterTemplates = z.infer<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = z.any()

export type PostCodeSearch = z.infer<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = z.any()

export type PostReturnAddress = z.infer<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = z.any()

export type ReferralAccounts = z.infer<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = z.any()

export type RemoveDuplicateContacts = z.infer<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = z.any()

export type RemoveOptedOutContacts = z.infer<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = z.any()

export type Reseller = z.infer<typeof ResellerSchema>

export const ResellerAccountSchema = z.any()

export type ResellerAccount = z.infer<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = z.any()

export type ResellerAccounts = z.infer<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = z.any()

export type ResellerSubdomain = z.infer<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = z.any()

export type SDKDownload = z.infer<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = z.any()

export type SMSDeliveryReceiptRules = z.infer<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = z.any()

export type SMSHistory = z.infer<typeof SMSHistorySchema>

export const SearchContactsListsSchema = z.any()

export type SearchContactsLists = z.infer<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = z.any()

export type SearchDedicatedNumbersByCountry = z.infer<typeof SearchDedicatedNumbersByCountrySchema>

export const SendFaxSchema = z.any()

export type SendFax = z.infer<typeof SendFaxSchema>

export const SendPostLetterSchema = z.any()

export type SendPostLetter = z.infer<typeof SendPostLetterSchema>

export const SendPostcardSchema = z.any()

export type SendPostcard = z.infer<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = z.any()

export type SendAVoiceCallTextToSpeech = z.infer<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = z.any()

export type SendAnMMS = z.infer<typeof SendAnMMSSchema>

export const SendAnSMSSchema = z.any()

export type SendAnSMS = z.infer<typeof SendAnSMSSchema>

export const StrippedStringsSchema = z.any()

export type StrippedStrings = z.infer<typeof StrippedStringsSchema>

export const SubaccountSchema = z.any()

export type Subaccount = z.infer<typeof SubaccountSchema>

export const SubaccountCollectionSchema = z.any()

export type SubaccountCollection = z.infer<typeof SubaccountCollectionSchema>

export const TemplatesSchema = z.any()

export type Templates = z.infer<typeof TemplatesSchema>

export const TimezonesSchema = z.any()

export type Timezones = z.infer<typeof TimezonesSchema>

export const TransactionalEmailSchema = z.any()

export type TransactionalEmail = z.infer<typeof TransactionalEmailSchema>

export const TransferContactSchema = z.any()

export type TransferContact = z.infer<typeof TransferContactSchema>

export const URLShorteningSchema = z.any()

export type URLShortening = z.infer<typeof URLShorteningSchema>

export const UploadImageSchema = z.any()

export type UploadImage = z.infer<typeof UploadImageSchema>

export const UploadAFileSchema = z.any()

export type UploadAFile = z.infer<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = z.any()

export type UserEmailTemplates = z.infer<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = z.any()

export type VerifyForgotPassword = z.infer<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = z.any()

export type VoiceDeliveryReceiptRules = z.infer<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = z.any()

export type VoiceHistory = z.infer<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = z.any()

export type VoiceLanguages = z.infer<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Client country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        }),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          address_city: z.string().meta({ description: 'Your address city.' }),
          address_country: z
            .string()
            .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
          address_line_1: z.string().meta({ description: 'Your address line 1.' }),
          address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
          address_name: z.string().meta({ description: 'Your address name.' }),
          address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
          address_state: z.string().meta({ description: 'Your address state.' }),
        })
        .meta({
          examples: [
            {
              address_city: 'Flynn',
              address_country: 'AU',
              address_line_1: 'Maritime Avenue',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: 6302,
              address_state: 'WA',
            },
          ],
        }),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          action: z.string().meta({ description: 'Action' }),
          action_address: z.string().meta({ description: 'Action Address' }),
          dedicated_number: z.string().meta({ description: 'Decicated Number' }),
          enabled: z.number().meta({ description: 'Enable' }),
          rule_name: z.string().meta({ description: 'Rule Name' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          from: z
            .string()
            .meta({ description: 'Your sender id. Must be a valid fax number.' })
            .exactOptional(),
          from_email: z
            .string()
            .meta({ description: 'An email address where the reply should be emailed to.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          messages: z.array(z.any()).meta({ description: 'Your messages.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
          examples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
                },
              ],
            },
          ],
        }),
    },
  },
}

export const getAccountHandler = defineHandler({})

export const putAccountHandler = defineHandler({
  json: z
    .object({
      account_name: z.string().meta({ description: 'Your delivery to value.' }),
      country: z.string().meta({ description: 'Your country.' }),
      password: z.string().meta({ description: 'Your password.' }),
      private_uploads: z
        .number()
        .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
        .exactOptional(),
      setting_sms_hide_business_name: z
        .number()
        .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
        .exactOptional(),
      setting_sms_hide_your_number: z
        .number()
        .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
        .exactOptional(),
      timezone: z.string().meta({ description: 'Timezone.' }),
      user_email: z.string().meta({ description: 'Your email.' }),
      user_first_name: z.string().meta({ description: 'Your first name.' }),
      user_last_name: z.string().meta({ description: 'Your last name.' }),
      user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      username: z.string().meta({ description: 'Your username.' }),
    })
    .meta({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'AU',
          password: 'pass',
          private_uploads: 1,
          setting_sms_hide_business_name: 1,
          setting_sms_hide_your_number: 0,
          timezone: 'Australia/Melbourne',
          user_email: 'johndoe@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1002',
          username: 'johndoe',
        },
      ],
    }),
})

export const postAccountHandler = defineHandler({
  json: z
    .object({
      account_name: z.string().meta({ description: 'Your delivery to value.' }),
      country: z.string().meta({ description: 'Your country.' }),
      password: z.string().meta({ description: 'Your password.' }),
      user_email: z.string().meta({ description: 'Your email.' }),
      user_first_name: z.string().meta({ description: 'Your first name.' }),
      user_last_name: z.string().meta({ description: 'Your last name.' }),
      user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      username: z.string().meta({ description: 'Your username.' }),
    })
    .meta({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'US',
          password: 'pass',
          user_email: 'johndoe1@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1001',
          username: 'johndoe1',
        },
      ],
    }),
})

export const getAccountUsageYearMonthTypeHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    month: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    type: z.string(),
  }),
})

export const putAccountVerifySendHandler = defineHandler({
  json: z
    .object({
      country: z.string().exactOptional(),
      type: z.string().exactOptional(),
      user_phone: z.string().exactOptional(),
    })
    .meta({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
})

export const putAccountVerifyVerifyActivationTokenHandler = defineHandler({
  param: z.object({ activation_token: z.string() }),
})

export const getAutomationsEmailReceiptHandler = defineHandler({})

export const postAutomationsEmailReceiptHandler = defineHandler({
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'URL',
          action_address: 'http://yourdomain.com',
          enabled: 1,
          match_type: 0,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const getAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }).exactOptional(),
      action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
      enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
      match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }).exactOptional(),
      rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
    })
    .meta({
      examples: [
        {
          action: 'URL',
          action_address: 'http://yourdomain.com',
          enabled: 1,
          match_type: 0,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const deleteAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getAutomationsFaxInboundHandler = defineHandler({})

export const postAutomationsFaxInboundHandler = defineHandler({
  json: z
    .object({
      action: z.string().meta({ description: 'Action' }),
      action_address: z.string().meta({ description: 'Action Address' }),
      dedicated_number: z.string().meta({ description: 'Decicated Number' }),
      enabled: z.number().meta({ description: 'Enable' }),
      rule_name: z.string().meta({ description: 'Rule Name' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'email@domain.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          rule_name: 'Rule Name',
        },
      ],
    }),
})

export const getAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: z.object({
    inbound_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: z.object({
    inbound_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      action: z.string().meta({ description: 'Action' }),
      action_address: z.string().meta({ description: 'Action Address' }),
      dedicated_number: z.string().meta({ description: 'Decicated Number' }),
      enabled: z.number().meta({ description: 'Enable' }),
      rule_name: z.string().meta({ description: 'Rule Name' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'email@domain.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          rule_name: 'Rule Name',
        },
      ],
    }),
})

export const deleteAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: z.object({
    inbound_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getAutomationsFaxReceiptsHandler = defineHandler({})

export const postAutomationsFaxReceiptsHandler = defineHandler({
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 2,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const getAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }).exactOptional(),
      action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
      enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
      match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }).exactOptional(),
      rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 1,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const deleteAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getAutomationsSmsInboundHandler = defineHandler({})

export const postAutomationsSmsInboundIndexHandler = defineHandler({
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      dedicated_number: z.number().meta({ description: 'Dedicated Number.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      message_search_term: z.string().meta({ description: 'Message Search Term.' }),
      message_search_type: z
        .number()
        .meta({
          description:
            'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          message_search_term: 'My Search Term',
          message_search_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const getAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: z.object({
    inbound_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: z.object({
    inbound_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      dedicated_number: z.string().meta({ description: 'Dedicated Number' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      message_search_term: z.string().meta({ description: 'Message Search Term.' }),
      message_search_type: z
        .number()
        .meta({
          description:
            'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          message_search_term: 'My Search Term',
          message_search_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const deleteAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: z.object({
    inbound_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getAutomationsSmsReceiptsHandler = defineHandler({})

export const postAutomationsSmsReceiptsHandler = defineHandler({
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      match_type: z
        .number()
        .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const getAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: z.object({
    receipt_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: z.object({
    receipt_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      match_type: z
        .number()
        .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const deleteAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: z.object({
    receipt_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getAutomationsVoiceReceiptsHandler = defineHandler({})

export const postAutomationsVoiceReceiptsHandler = defineHandler({
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      match_type: z
        .number()
        .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const getAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: z.object({
    receipt_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: z.object({
    receipt_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      action: z.string().meta({ description: 'Action.' }),
      action_address: z.string().meta({ description: 'Action Address.' }),
      enabled: z.number().meta({ description: 'Enabled.' }),
      match_type: z
        .number()
        .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
      rule_name: z.string().meta({ description: 'Rule Name.' }),
    })
    .meta({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
})

export const deleteAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: z.object({
    receipt_rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getContactSuggestionsHandler = defineHandler({})

export const getCountriesHandler = defineHandler({})

export const getDeliveryIssuesHandler = defineHandler({})

export const postDeliveryIssuesHandler = defineHandler({
  json: z
    .object({
      client_comments: z.string().meta({ description: "The user's comments." }).exactOptional(),
      description: z.string().meta({ description: 'The description of the message.' }),
      email_address: z.string().meta({ description: "The user's email address." }),
      message_id: z.string().meta({ description: 'The message id of the message.' }),
      type: z
        .string()
        .meta({
          description:
            'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
        }),
    })
    .meta({
      examples: [
        {
          client_comments: 'test',
          description: 'This is a test',
          email_address: 'john_doe@user.com',
          message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
          type: 'SMS',
        },
      ],
    }),
})

export const getEmailCampaignsHandler = defineHandler({})

export const postEmailCampaignsPriceHandler = defineHandler({
  json: z
    .object({
      from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
      from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
      list_id: z.number().meta({ description: 'The list id you want to access.' }),
      name: z.string().meta({ description: 'The name of the sender.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      subject: z.string().meta({ description: 'The subject of the email campaign.' }),
      template_id: z.number().meta({ description: 'The template id you want to use.' }),
    })
    .meta({
      examples: [
        {
          body: '<p>This is a test</p>',
          from_email_address_id: 2,
          from_name: 'From name',
          list_id: 456,
          name: 'John Doe',
          subject: 'Lorem Ipsum',
          template_id: 31,
        },
      ],
    }),
})

export const postEmailCampaignsSendHandler = defineHandler({
  json: z
    .object({
      from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
      from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
      list_id: z.number().meta({ description: 'The list id you want to access.' }),
      name: z.string().meta({ description: 'The name of the sender.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      subject: z.string().meta({ description: 'The subject of the email campaign.' }),
      template_id: z.number().meta({ description: 'The template id you want to use.' }),
    })
    .meta({
      examples: [
        {
          body: '<p>This is a test</p>',
          from_email_address_id: 2,
          from_name: 'From name',
          list_id: 456,
          name: 'John Doe',
          subject: 'Lorem Ipsum',
          template_id: 31,
        },
      ],
    }),
})

export const getEmailCampaignsCampaignIdHistoryHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: z.object({
    email_campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: z.object({
    email_campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      from_email_address_id: z
        .number()
        .meta({ description: 'The allowed email address id.' })
        .exactOptional(),
      from_name: z
        .string()
        .meta({ description: 'The name that will appear on the email.' })
        .exactOptional(),
      list_id: z.number().meta({ description: 'The list id you want to access.' }).exactOptional(),
      name: z.string().meta({ description: 'The name of the sender.' }).exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      subject: z
        .string()
        .meta({ description: 'The subject of the email campaign.' })
        .exactOptional(),
      template_id: z
        .number()
        .meta({ description: 'The template id you want to use.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          body: '<p>This is a test</p>',
          from_email_address_id: 2,
          from_name: 'From name',
          list_id: 456,
          name: 'John Doe',
          subject: 'Lorem Ipsum',
          template_id: 31,
        },
      ],
    }),
})

export const putEmailCampaignsEmailCampaignIdCancelHandler = defineHandler({
  param: z.object({
    email_campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putEmailAddressVerifyEmailAddressIdSendHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putEmailAddressVerifyEmailAddressIdVerifyActivationTokenHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    activation_token: z.string(),
  }),
})

export const getEmailAddressesHandler = defineHandler({})

export const postEmailAddressesHandler = defineHandler({
  json: z
    .object({
      Body: z
        .string()
        .meta({ description: '{\n    "email_address" : "test222@user.com"\n}' })
        .exactOptional(),
      email_address: z.string().meta({ description: 'Your email.' }),
    })
    .meta({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getEmailHistoryHandler = defineHandler({})

export const getEmailHistoryExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getEmailMasterTemplatesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesCategoryIdHandler = defineHandler({
  param: z.object({ category_id: z.string() }),
})

export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesHandler = defineHandler({
  param: z.object({ category_id: z.string() }),
})

export const getEmailMasterTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
})

export const postEmailPriceHandler = defineHandler({
  json: z
    .object({
      attachments: z
        .array(z.any())
        .meta({
          description: 'The attachments of the email. See sample request for more details.',
        }),
      bcc: z
        .array(z.any())
        .meta({ description: 'The bcc of the email. See sample request for more details.' })
        .exactOptional(),
      body: z.string().meta({ description: 'The content of the email.' }),
      cc: z
        .array(z.any())
        .meta({ description: 'The cc of the email. See sample request for more details.' })
        .exactOptional(),
      'from.email_address_id': z.number().meta({ description: "The sender's email address id." }),
      'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
      subject: z.string().meta({ description: 'The subject of the email.' }),
      to: z
        .array(z.any())
        .meta({ description: 'The recipients of the email. See sample request for more details.' }),
    })
    .meta({
      examples: [
        {
          attachments: [
            {
              content: '<string>',
              content_id: '<string>',
              disposition: '<string>',
              filename: '<string>',
              type: '<string>',
            },
          ],
          bcc: [{ email: '<string>', name: '<string>' }],
          body: '<string>|required',
          cc: [{ email: '<string>', name: '<string>' }],
          from: { email_address_id: '<integer>|required', name: '<string>' },
          schedule: '<integer>',
          subject: '<string>|required',
          to: [{ email: '<string>|required', name: '<string>' }],
        },
      ],
    }),
})

export const postEmailReceiptsHandler = defineHandler({
  json: z
    .object({
      url: z
        .string()
        .meta({
          description: "Your URL if using the push option or 'poll' if using the pull option.",
        }),
    })
    .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
})

export const postEmailSendHandler = defineHandler({
  json: z
    .object({
      attachments: z
        .array(z.any())
        .meta({ description: 'The attachments of the email.' })
        .exactOptional(),
      bcc: z
        .array(z.any())
        .meta({ description: 'The bcc of the email. Follows the same structure as `to`.' })
        .exactOptional(),
      body: z.string().meta({ description: 'The content of the email.' }),
      cc: z
        .array(z.any())
        .meta({ description: 'The cc of the email. Follows the same structure as `to`.' })
        .exactOptional(),
      'from.email_address_id': z.number().meta({ description: "The sender's email address ID." }),
      'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      to: z.array(z.any()).meta({ description: 'The recipients of the email.' }),
    })
    .meta({
      examples: [
        {
          attachments: [
            {
              content: 'ZmlsZSBjb250ZW50cw==',
              content_id: 'text',
              disposition: 'attachment',
              filename: 'text.txt',
              type: 'text/plain',
            },
          ],
          bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
          body: 'Lorem ipsum',
          cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
          from: { email_address_id: 1, name: 'Joanne Doe' },
          subject: 'Test subject',
          to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
        },
      ],
    }),
})

export const getEmailTemplatesHandler = defineHandler({})

export const postEmailTemplatesHandler = defineHandler({
  json: z
    .object({
      template_id_master: z
        .number()
        .meta({ description: 'The ID of the master template you want to base on.' }),
      template_name: z.string().meta({ description: 'The intended name for the new template.' }),
    })
    .meta({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
})

export const postEmailTemplatesImagesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({
      image: z.string().meta({ description: 'Uploads your selected image file.' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'Uploads the image from the supplied URL.' })
        .exactOptional(),
    })
    .meta({ examples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }] }),
})

export const getEmailTemplatesTemplateIdHandler = defineHandler({
  param: z.object({
    template_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putEmailTemplatesTemplateIdHandler = defineHandler({
  param: z.object({
    template_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({
    body: z.string().meta({ description: 'Your template body.' }),
    template_name: z.string().meta({ description: 'The intended name for the new template.' }),
  }),
})

export const deleteEmailTemplatesTemplateIdHandler = defineHandler({
  param: z.object({
    template_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getFaxHistoryExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderByHandler = defineHandler({
  param: z.object({
    date_from: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    date_to: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    q: z.string(),
    order_by: z.string(),
  }),
})

export const postFaxPriceHandler = defineHandler({
  json: z
    .object({
      country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
      from: z
        .string()
        .meta({ description: 'Your sender id. Must be a valid fax number.' })
        .exactOptional(),
      from_email: z
        .string()
        .meta({ description: 'An email address where the reply should be emailed to.' })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      messages: z.array(z.any()).meta({ description: 'Your messages.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
    })
    .meta({
      examples: [
        {
          file_url:
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
          messages: [
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'will@smith.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111111',
            },
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'john@doe.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111122',
            },
          ],
        },
      ],
    }),
})

export const getFaxReceiptsHandler = defineHandler({})

export const postFaxReceiptsHandler = defineHandler({
  json: z
    .object({
      url: z
        .string()
        .meta({
          description: "Your URL if using the push option or 'poll' if using the pull option.",
        }),
    })
    .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
})

export const putFaxReceiptsReadHandler = defineHandler({
  json: z
    .object({
      date_before: z
        .number()
        .meta({
          description:
            'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ date_before: 1441958441 }] }),
})

export const getFaxReceiptsMessageIdHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const postFaxSendHandler = defineHandler({
  json: z
    .object({
      country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
      from: z
        .string()
        .meta({ description: 'Your sender id. Must be a valid fax number.' })
        .exactOptional(),
      from_email: z
        .string()
        .meta({ description: 'An email address where the reply should be emailed to.' })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      messages: z.array(z.any()).meta({ description: 'Your messages.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
    })
    .meta({
      examples: [
        {
          file_url:
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
          messages: [
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'will@smith.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111111',
            },
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'john@doe.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111122',
            },
          ],
        },
      ],
    }),
})

export const putForgotPasswordHandler = defineHandler({
  json: z
    .object({ username: z.string().meta({ description: 'Your username.' }) })
    .meta({ examples: [{ username: '0F6pKiiuca' }] }),
})

export const putForgotPasswordVerifyHandler = defineHandler({
  json: z
    .object({
      activation_token: z.string().meta({ description: 'Your email activation token.' }),
      password: z.string().meta({ description: 'Your new password.' }),
      subaccount_id: z.number().meta({ description: 'Your subaccount id.' }),
    })
    .meta({
      examples: [
        {
          activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
          password: '0F6pKiiuca',
          subaccount_id: 54,
        },
      ],
    }),
})

export const putForgotUsernameHandler = defineHandler({
  json: z
    .object({
      country: z
        .string()
        .meta({
          description:
            'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
        })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'Your email. This is required if phone_number is not present.' })
        .exactOptional(),
      phone_number: z
        .number()
        .meta({ description: 'Your phone number. This is required if email is not present.' })
        .exactOptional(),
    })
    .meta({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
})

export const getListsHandler = defineHandler({})

export const postListsHandler = defineHandler({
  json: z
    .object({ list_name: z.string().meta({ description: 'Your contact list name.' }) })
    .meta({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
})

export const putListsFromListIdContactsContactIdToListIdHandler = defineHandler({
  param: z.object({
    from_list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    contact_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    to_list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getListsListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putListsListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      list_name: z.string().meta({ description: 'Your new contact list name.' }).exactOptional(),
    })
    .meta({ examples: [{ list_name: 'ListlPJf33ksjP' }] }),
})

export const deleteListsListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getListsListIdContactsHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const postListsListIdContactsHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
      address_country: z
        .string()
        .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
        .exactOptional(),
      address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
      address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
      address_postal_code: z.string().meta({ description: 'Contact postal code.' }).exactOptional(),
      address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
      custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
      custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
      custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
      custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
      email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
      fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
      first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
      last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
      organization_name: z
        .string()
        .meta({ description: 'Your organization name.' })
        .exactOptional(),
      phone_number: z.string().meta({ description: 'Contact phone number in E.164 format.' }),
    })
    .meta({
      examples: [
        {
          address_city: 'Nevada',
          address_country: 'US',
          address_line_1: 'Block 2',
          address_line_2: 'Cool Bldg.',
          address_postal_code: '36063',
          address_state: 'Las Vegas',
          custom_1: 'Custom 1',
          custom_2: 'Custom 2',
          custom_3: 'Custom 3',
          custom_4: 'Custom 4',
          email: 'ellen@diaz.com',
          fax_number: '+16783270696',
          first_name: 'Ellen',
          last_name: 'Diaz',
          organization_name: 'Awesome Organization',
          phone_number: '+16783270696',
        },
      ],
    }),
})

export const getListsListIdContactsContactIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    contact_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putListsListIdContactsContactIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    contact_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
      address_country: z
        .string()
        .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
        .exactOptional(),
      address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
      address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
      address_postal_code: z.string().meta({ description: 'Contact postal code.' }).exactOptional(),
      address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
      custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
      custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
      custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
      custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
      email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
      fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
      first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
      last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
      organization_name: z
        .string()
        .meta({ description: 'Contact organization name.' })
        .exactOptional(),
      phone_number: z
        .string()
        .meta({ description: 'Contact phone number in E.164 format.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          address_city: 'Nevada',
          address_country: 'US',
          address_line_1: 'Block 6',
          address_line_2: 'Cool Bldg.',
          address_postal_code: '36063',
          address_state: 'Las Vegas',
          custom_1: 'Custom S72oJ9Teba',
          custom_2: 'Custom NvrRJrKWeq',
          custom_3: 'Custom 2ws94p1Dop',
          custom_4: 'Custom Ku0AaIS5xb',
          email: 'ellen@diaz.com',
          fax_number: '+16783276356',
          first_name: 'Ellen',
          last_name: 'Diaz',
          organization_name: 'Awesome Organization',
          phone_number: '+16783275492',
        },
      ],
    }),
})

export const deleteListsListIdContactsContactIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    contact_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getListsListIdExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string(), list_id: z.string() }),
})

export const postListsListIdImportHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      field_order: z
        .array(z.any())
        .meta({ description: 'Your field order for your contact import file.' }),
      file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
    })
    .meta({
      examples: [
        {
          field_order: [
            'phone',
            'first_name',
            'last_name',
            'custom1',
            'custom2',
            'custom3',
            'custom4',
            'fax_number',
            'organization_name',
            'email',
            'address_line_1',
            'address_line_2',
            'address_city',
            'address_state',
            'address_postal_code',
            'address_country',
          ],
          file_url: 'http://yourdomain.com/import.csv',
        },
      ],
    }),
})

export const postListsListIdImportCsvPreviewHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({ file_url: z.string().meta({ description: 'Path to your CSV import file.' }) })
    .meta({ examples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }] }),
})

export const getListsListIdImportFieldsHandler = defineHandler({
  param: z.object({ list_id: z.string() }),
})

export const putListsListIdRemoveDuplicatesHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      fields: z
        .array(z.any())
        .meta({ description: "List of Contact's fields to be used for checking." }),
    })
    .meta({
      examples: [
        { fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'] },
      ],
    }),
})

export const putListsListIdRemoveOptedOutContactsOptOutListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    opt_out_list_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putMmsCancelAllHandler = defineHandler({})

export const getMmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateToHandler = defineHandler({
  param: z.object({
    q: z.string(),
    order_by: z.string(),
    date_from: z.string(),
    date_to: z.string(),
  }),
})

export const postMmsPriceHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your message.' }),
      country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      from_email: z
        .string()
        .meta({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      media_file: z.string().meta({ description: 'Media file you want to send.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
    })
    .meta({
      examples: [
        {
          media_file: 'http://yourdomain.com/tpLaX6A.gif',
          messages: [
            {
              body: 'This is a test body with special character: 英',
              country: 'AU',
              from: 'test',
              source: 'php',
              subject: 'This is a subject',
              to: '+61437111222',
            },
          ],
        },
      ],
    }),
})

export const getMmsReceiptsHandler = defineHandler({})

export const putMmsReceiptsReadHandler = defineHandler({})

export const getMmsReceiptsMessageIdHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const postMmsSendHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your message.' }),
      country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      from: z
        .string()
        .meta({
          description:
            'The number to send from. Either leave blank or use a ClickSend number only.',
        })
        .exactOptional(),
      from_email: z
        .string()
        .meta({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      media_file: z.string().meta({ description: 'Media file you want to send.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
    })
    .meta({
      examples: [
        {
          media_file: 'http://yourdomain.com/tpLaX6A.gif',
          messages: [
            {
              body: 'This is a test body with special character: 英',
              country: 'AU',
              from: 'test',
              source: 'php',
              subject: 'This is a subject',
              to: '+61437111222',
            },
          ],
        },
      ],
    }),
})

export const putMmsMessageIdCancelHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const getNumbersHandler = defineHandler({})

export const postNumbersBuyDedicatedNumberHandler = defineHandler({
  param: z.object({ dedicated_number: z.string() }),
})

export const getNumbersSearchCountrySearch1SearchType2Handler = defineHandler({
  param: z.object({
    country: z.string(),
    search: z.string(),
    search_type: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getPostDirectMailCampaignsHandler = defineHandler({})

export const postPostDirectMailCampaignsPriceHandler = defineHandler({
  json: z
    .object({
      areas: z
        .array(z.any())
        .meta({
          description:
            'List of location where you want to send your campaign, and the quantity per location.',
        })
        .exactOptional(),
      file_urls: z
        .array(z.any())
        .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
      name: z.string().meta({ description: 'Campaign name.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          areas: [
            { location_id: 22, quantity: 12 },
            { location_id: 21, quantity: 10 },
            { location_id: 21, quantity: 10 },
          ],
          custom_string: 'Custom String',
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://rest.clicksend.com/files/F3CA1167-381B-47FE-A146-3DF87BE7EEC2.pdf',
          ],
          name: 'My Campaign',
          schedule: 1477384503,
          size: 'A5',
          source: 'My Source',
        },
      ],
    }),
})

export const postPostDirectMailCampaignsSendHandler = defineHandler({
  json: z
    .object({
      areas: z
        .array(z.any())
        .meta({
          description:
            'List of location where you want to send your campaign, and the quantity per location.',
        })
        .exactOptional(),
      file_urls: z
        .array(z.any())
        .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
      name: z.string().meta({ description: 'Campaign name.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          areas: [
            { location_id: 1, quantity: 100 },
            { location_id: 2, quantity: 100 },
            { location_id: 3, quantity: 50 },
          ],
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
          ],
          name: 'My Campaign',
          schedule: 1477032023,
          size: 'A5',
          source: 'wordpress',
        },
      ],
    }),
})

export const getPostDirectMailLocationsSearchCountryQQueryHandler = defineHandler({
  param: z.object({ country: z.string(), query: z.string() }),
})

export const postPostLettersDetectAddressHandler = defineHandler({
  json: z.union([
    z
      .object({
        content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
      })
      .meta({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
    z
      .object({
        address: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
      })
      .meta({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
  ]),
})

export const getPostLettersHistoryHandler = defineHandler({})

export const getPostLettersHistoryExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const postPostLettersPriceHandler = defineHandler({
  json: z
    .object({
      colour: z.number().meta({ description: 'Is it in colored?' }).exactOptional(),
      duplex: z.number().meta({ description: 'Is it in duplex?' }).exactOptional(),
      file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
      priority_post: z
        .number()
        .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
        .exactOptional(),
      recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
      template_used: z
        .number()
        .meta({
          description:
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          colour: 1,
          duplex: 0,
          file_url: 'http://yourdomain.com/file.pdf',
          priority_post: 0,
          recipients: [
            {
              address_city: 'CITY',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: 'Address 2',
              address_name: 'My Home Address',
              address_postal_code: 123456,
              address_state: 'State',
              custom_string: 'Custom kn0ChLhwn6',
              return_address_id: 1,
              schedule: 1449573604,
            },
          ],
          template_used: 1,
        },
      ],
    }),
})

export const postPostLettersSendHandler = defineHandler({
  json: z
    .object({
      colour: z
        .number()
        .meta({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' })
        .exactOptional(),
      duplex: z
        .number()
        .meta({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' })
        .exactOptional(),
      file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
      priority_post: z
        .number()
        .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
        .exactOptional(),
      recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
      template_used: z
        .number()
        .meta({
          description:
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          colour: 1,
          duplex: 0,
          file_url: 'http://yourdomain.com/file.pdf',
          priority_post: 0,
          recipients: [
            {
              address_city: 'CITY',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: 'Address 2',
              address_name: 'My Home Address',
              address_postal_code: 123456,
              address_state: 'State',
              custom_string: 'Custom kn0ChLhwn6',
              return_address_id: 1,
              schedule: 1449573604,
            },
          ],
          template_used: 1,
        },
      ],
    }),
})

export const getPostPostcardsExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getPostPostcardsHistoryHandler = defineHandler({})

export const postPostPostcardsPriceHandler = defineHandler({
  json: z
    .object({
      file_urls: z
        .array(z.any())
        .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
      recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
    })
    .meta({
      examples: [
        {
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
          ],
          recipients: [
            {
              address_city: 'City',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: '123456',
              address_state: 'State',
              custom_string: 'Custom abc123',
              return_address_id: 1,
            },
          ],
        },
      ],
    }),
})

export const postPostPostcardsSendHandler = defineHandler({
  json: z
    .object({
      file_urls: z
        .array(z.any())
        .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
      recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
    })
    .meta({
      examples: [
        {
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
          ],
          recipients: [
            {
              address_city: 'City',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: '123456',
              address_state: 'State',
              custom_string: 'Custom abc123',
              return_address_id: 1,
            },
          ],
        },
      ],
    }),
})

export const getPostReturnAddressesHandler = defineHandler({})

export const postPostReturnAddressesHandler = defineHandler({
  json: z
    .object({
      address_city: z.string().meta({ description: 'Your address city.' }),
      address_country: z
        .string()
        .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
      address_line_1: z.string().meta({ description: 'Your address line 1.' }),
      address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
      address_name: z.string().meta({ description: 'Your address name.' }),
      address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
      address_state: z.string().meta({ description: 'Your address state.' }),
    })
    .meta({
      examples: [
        {
          address_city: 'Flynn',
          address_country: 'AU',
          address_line_1: 'Maritime Avenue',
          address_line_2: '',
          address_name: 'John Smith',
          address_postal_code: 6302,
          address_state: 'WA',
        },
      ],
    }),
})

export const getPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: z.object({
    return_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: z.object({
    return_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      address_city: z.string().meta({ description: 'Your address city.' }),
      address_country: z
        .string()
        .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
      address_line_1: z.string().meta({ description: 'Your address line 1.' }),
      address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
      address_name: z.string().meta({ description: 'Your address name.' }),
      address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
      address_state: z.string().meta({ description: 'Your address state.' }),
    })
    .meta({
      examples: [
        {
          address_city: 'Flynn',
          address_country: 'AU',
          address_line_1: 'Maritime Avenue',
          address_line_2: '',
          address_name: 'John Smith',
          address_postal_code: 6302,
          address_state: 'WA',
        },
      ],
    }),
})

export const deletePostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: z.object({
    return_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getPricingCountryCurrencyCurrencyHandler = defineHandler({
  param: z.object({ country: z.string(), currency: z.string() }),
})

export const getRechargeCreditCardHandler = defineHandler({})

export const putRechargeCreditCardHandler = defineHandler({
  json: z
    .object({
      bank_name: z.string().meta({ description: "Your bank's name that issued the credit card." }),
      cvc: z.number().meta({ description: 'Your CVC digits.' }),
      expiry_month: z.number().meta({ description: 'Your credit card expiry month.' }),
      expiry_year: z
        .number()
        .meta({ description: 'Your credit card expiry year.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Your name.' }),
      number: z.number().meta({ description: 'Your credit card no.' }).exactOptional(),
    })
    .meta({
      examples: [
        {
          bank_name: 'Robotic Banking',
          cvc: '123',
          expiry_month: '05',
          expiry_year: '2016',
          name: 'Roland Robot',
          number: '5520000000000000',
        },
      ],
    }),
})

export const getRechargePackagesCountryCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
})

export const putRechargePurchasePackageIdHandler = defineHandler({
  param: z.object({
    package_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getRechargeTransactionsHandler = defineHandler({})

export const getRechargeTransactionsTransactionIdHandler = defineHandler({
  param: z.object({ transaction_id: z.string() }),
})

export const getReferralAccountsHandler = defineHandler({})

export const getResellerHandler = defineHandler({})

export const putResellerHandler = defineHandler({
  json: z
    .object({
      allow_public_signups: z.number().meta({ description: 'Allow public signups.' }),
      colour_navigation: z.string().meta({ description: 'Colour navigation.' }),
      company_name: z.string().meta({ description: 'Company name.' }),
      default_margin: z.number().meta({ description: 'Default margin.' }),
      default_margin_numbers: z.number().meta({ description: 'Default margin numbers.' }),
      logo_url_dark: z.string().meta({ description: 'Logo URL (dark)' }),
      logo_url_light: z.string().meta({ description: 'Logo URL (light)' }),
      subdomain: z.string().meta({ description: 'Subdomain.' }),
      trial_balance: z.number().meta({ description: 'Trial balance.' }),
    })
    .meta({
      examples: [
        {
          allow_public_signups: 1,
          colour_navigation: '#9999FF',
          company_name: 'MyCompany',
          default_margin: 100,
          default_margin_numbers: 150,
          logo_url_dark: 'http://yourdomain.com/dark',
          logo_url_light: 'http://yourdomain.com/light',
          subdomain: 'subdomain',
          trial_balance: 50,
        },
      ],
    }),
})

export const getResellerAccountsHandler = defineHandler({})

export const postResellerAccountsHandler = defineHandler({
  json: z
    .object({
      account_name: z.string().meta({ description: 'Your delivery to value.' }),
      country: z.string().meta({ description: 'Client country.' }),
      password: z.string().meta({ description: 'Your password.' }),
      user_email: z.string().meta({ description: 'Your email.' }),
      user_first_name: z.string().meta({ description: 'Your first name.' }),
      user_last_name: z.string().meta({ description: 'Your last name.' }),
      user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      username: z.string().meta({ description: 'Your username.' }),
    })
    .meta({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'US',
          password: 'pass',
          user_email: 'johndoe2@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1002',
          username: 'johndoe2',
        },
      ],
    }),
})

export const postResellerAccountsPublicHandler = defineHandler({
  json: z
    .object({
      account_name: z.string().meta({ description: 'Your delivery to value.' }),
      country: z.string().meta({ description: 'Client country.' }),
      password: z.string().meta({ description: 'Your password.' }),
      reseller_user_id: z.number().meta({ description: 'Reseller User ID.' }),
      user_email: z.string().meta({ description: 'Your email.' }),
      user_first_name: z.string().meta({ description: 'Your first name.' }),
      user_last_name: z.string().meta({ description: 'Your last name.' }),
      user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      username: z.string().meta({ description: 'Your username.' }),
    })
    .meta({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'AU',
          password: 'pass',
          reseller_user_id: 1,
          user_email: 'johnis@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Awesome',
          user_phone: '+61261063270',
          username: 'john_awesome',
        },
      ],
    }),
})

export const getResellerAccountsClientUserIdHandler = defineHandler({
  param: z.object({
    client_user_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putResellerAccountsClientUserIdHandler = defineHandler({
  param: z.object({
    client_user_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      account_name: z.string().meta({ description: 'Your delivery to value.' }),
      country: z.string().meta({ description: 'Client country.' }),
      password: z.string().meta({ description: 'Your password.' }),
      user_email: z.string().meta({ description: 'Your email.' }),
      user_first_name: z.string().meta({ description: 'Your first name.' }),
      user_last_name: z.string().meta({ description: 'Your last name.' }),
      user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      username: z.string().meta({ description: 'Your username.' }),
    })
    .meta({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'US',
          password: 'pass',
          user_email: 'johndoe2@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1002',
          username: 'johndoe2',
        },
      ],
    }),
})

export const putResellerTransferCreditHandler = defineHandler({
  json: z
    .object({
      balance: z.number().meta({ description: 'Your amount.' }),
      client_user_id: z.string().meta({ description: 'Your client user id.' }),
      currency: z.string().meta({ description: 'Your currency.' }),
    })
    .meta({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
})

export const getResellerSubdomainHandler = defineHandler({
  param: z.object({ subdomain: z.string() }),
})

export const getSdkDownloadTypeHandler = defineHandler({ param: z.object({ type: z.string() }) })

export const getSearchContactsListsQQHandler = defineHandler({ param: z.object({ q: z.string() }) })

export const getSmsCampaignsHandler = defineHandler({})

export const postSmsCampaignsPriceHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your campaign message.' }),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      list_id: z.number().meta({ description: 'Your list id.' }),
      name: z.string().meta({ description: 'Your campaign name.' }),
    })
    .meta({
      examples: [
        {
          body: '(First Name), this is your new campaign message.',
          from: '+61353787448',
          list_id: 428,
          name: 'My Campaign 1',
        },
      ],
    }),
})

export const postSmsCampaignsSendHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your campaign message.' }),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      list_id: z.number().meta({ description: 'Your list id.' }),
      name: z.string().meta({ description: 'Your campaign name.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      url_to_shorten: z
        .string()
        .meta({
          description:
            'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
        }),
    })
    .meta({
      examples: [
        {
          body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
          from: '+61353787448',
          list_id: 428,
          name: 'My Campaign 1',
          schedule: 1444821615,
          url_to_shorten: 'http://yourdomain.com/',
        },
      ],
    }),
})

export const getSmsCampaignsCampaignIdLinkExportFilenameFilenameHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    filename: z.string(),
  }),
})

export const getSmsCampaignsCampaignIdLinkStatisticsHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getSmsCampaignsCampaignIdLinkTrackingHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: z.object({
    sms_campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: z.object({
    sms_campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      body: z.string().meta({ description: 'Your campaign message.' }),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      list_id: z.number().meta({ description: 'Your list id.' }),
      name: z.string().meta({ description: 'Your campaign name.' }),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          body: 'his is an awesome message.',
          from: '+61353787447',
          list_id: 428,
          name: 'Awesome campaign.',
          schedule: 1444821615,
        },
      ],
    }),
})

export const putSmsCampaignsSmsCampaignIdCancelHandler = defineHandler({
  param: z.object({
    sms_campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putSmsCancelAllHandler = defineHandler({})

export const getSmsEmailSmsHandler = defineHandler({})

export const postSmsEmailSmsHandler = defineHandler({
  json: z
    .object({
      email_address: z.string().meta({ description: 'Your email address.' }),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
})

export const getSmsEmailSmsStrippedStringsHandler = defineHandler({})

export const postSmsEmailSmsStrippedStringsHandler = defineHandler({
  json: z
    .object({
      strip_string: z
        .string()
        .meta({ description: 'The string that you want to strip from the body of email.' }),
    })
    .meta({ examples: [{ strip_string: '~~~test~~~' }] }),
})

export const getSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      strip_string: z
        .string()
        .meta({ description: 'The string that you want to strip from the body of email.' })
        .exactOptional(),
    })
    .meta({ examples: [{ strip_string: '~~~test1~~~' }] }),
})

export const deleteSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: z.object({
    rule_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      email_address: z.string().meta({ description: 'Your email address.' }),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }] }),
})

export const deleteSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: z.object({
    email_address_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getSmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getSmsHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: z.object({ date_from: z.string(), date_to: z.string() }),
})

export const getSmsInboundHandler = defineHandler({})

export const postSmsInboundHandler = defineHandler({
  json: z
    .object({
      url: z
        .string()
        .meta({
          description: "Your URL if using the push option or 'poll' if using the pull option.",
        }),
    })
    .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
})

export const putSmsInboundReadHandler = defineHandler({
  json: z
    .object({
      date_before: z
        .number()
        .meta({
          description:
            'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
        }),
    })
    .meta({ examples: [{ date_before: 1442398100 }] }),
})

export const putSmsInboundReadMessageIdHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const getSmsInboundOutboundMessageIdHandler = defineHandler({
  param: z.object({ outbound_message_id: z.string() }),
})

export const postSmsPriceHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your message.' }),
      country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
    })
    .meta({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              from: 'sendmobile',
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              from: 'sendlist',
              list_id: 428,
              schedule: 1436876011,
              source: 'php',
            },
          ],
        },
      ],
    }),
})

export const getSmsReceiptsHandler = defineHandler({})

export const postSmsReceiptsHandler = defineHandler({
  json: z
    .object({
      url: z
        .string()
        .meta({
          description: "Your URL if using the push option or 'poll' if using the pull option.",
        }),
    })
    .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
})

export const putSmsReceiptsReadHandler = defineHandler({
  json: z
    .object({
      date_before: z
        .number()
        .meta({
          description:
            'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ date_before: 1441958441 }] }),
})

export const getSmsReceiptsMessageIdHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const postSmsSendHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your message.' }),
      country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      from: z
        .string()
        .meta({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        })
        .exactOptional(),
      from_email: z
        .string()
        .meta({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
    })
    .meta({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              from: 'sendmobile',
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              from: 'sendlist',
              list_id: 428,
              schedule: 1436876011,
              source: 'php',
            },
          ],
        },
      ],
    }),
})

export const getSmsTemplatesHandler = defineHandler({})

export const postSmsTemplatesHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your template body.' }),
      template_name: z.string().meta({ description: 'Your template name.' }),
    })
    .meta({
      examples: [
        {
          body: 'This is a sample content: H7YI68B3yk for this template.',
          template_name: 'Template 501916',
        },
      ],
    }),
})

export const putSmsTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({
      body: z.string().meta({ description: 'Your template body.' }),
      template_name: z.string().meta({ description: 'Your template name.' }),
    })
    .meta({
      examples: [
        {
          body: 'This is a sample content: Sc0KNWgSMG for this template.',
          template_name: 'I am updated',
        },
      ],
    }),
})

export const deleteSmsTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
})

export const putSmsMessageIdCancelHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const getStatisticsSmsHandler = defineHandler({})

export const getStatisticsVoiceHandler = defineHandler({})

export const getSubaccountsHandler = defineHandler({})

export const postSubaccountsHandler = defineHandler({
  json: z
    .object({
      access_billing: z
        .number()
        .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
        .exactOptional(),
      access_contacts: z
        .number()
        .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
        .exactOptional(),
      access_reporting: z
        .number()
        .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
        .exactOptional(),
      access_settings: z
        .number()
        .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
        .exactOptional(),
      access_users: z
        .number()
        .meta({ description: 'Your access users flag value, must be 1 or 0.' })
        .exactOptional(),
      api_username: z.string().meta({ description: 'Your new api username.' }),
      email: z.string().meta({ description: 'Your new email.' }),
      first_name: z.string().meta({ description: 'Your firstname.' }),
      last_name: z.string().meta({ description: 'Your lastname.' }),
      password: z.string().meta({ description: 'Your new password.' }),
      phone_number: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      share_campaigns: z
        .number()
        .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          api_username: 'nameP99',
          email: 'testvrq@gmail.com',
          first_name: 'FirstnameeGPqV',
          last_name: 'LastnamePvjJp',
          password: 'pass',
          phone_number: '941-751-3278',
        },
      ],
    }),
})

export const getSubaccountsSubaccountIdHandler = defineHandler({
  param: z.object({ subaccount_id: z.string() }),
})

export const putSubaccountsSubaccountIdHandler = defineHandler({
  param: z.object({
    subaccount_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z
    .object({
      access_billing: z
        .number()
        .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
        .exactOptional(),
      access_contacts: z
        .number()
        .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
        .exactOptional(),
      access_reporting: z
        .number()
        .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
        .exactOptional(),
      access_settings: z
        .number()
        .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
        .exactOptional(),
      access_users: z
        .number()
        .meta({ description: 'Your access users flag value, must be 1 or 0.' })
        .exactOptional(),
      email: z.string().meta({ description: 'Your new email.' }).exactOptional(),
      first_name: z.string().meta({ description: 'Your firstname.' }).exactOptional(),
      last_name: z.string().meta({ description: 'Your lastname.' }).exactOptional(),
      password: z.string().meta({ description: 'Your new password.' }).exactOptional(),
      phone_number: z
        .string()
        .meta({ description: 'Your phone number in E.164 format.' })
        .exactOptional(),
      share_campaigns: z
        .number()
        .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          access_billing: 1,
          access_contacts: 1,
          access_email: 1,
          access_fax: 1,
          access_mms: 1,
          access_post: 1,
          access_reporting: 1,
          access_reseller: 1,
          access_settings: 1,
          access_sms: 1,
          access_users: 1,
          access_voice: 1,
          email: 'testfP0.updated@gmail.com',
          first_name: 'FirstnameKvdRZUpdated',
          last_name: 'LastnameHUPYGUpdated',
          notes: null,
          password: 'pass',
          phone_number: '+19417519130',
          share_campaigns: 0,
        },
      ],
    }),
})

export const deleteSubaccountsSubaccountIdHandler = defineHandler({
  param: z.object({
    subaccount_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const putSubaccountsSubaccountIdRegenApiKeyHandler = defineHandler({
  param: z.object({
    subaccount_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getTimezonesHandler = defineHandler({})

export const postUploadsConvertConvertHandler = defineHandler({
  json: z.union([
    z
      .object({
        content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
        convert: z.string().meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
      })
      .meta({
        examples: [
          {
            content:
              'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
          },
        ],
      }),
    z.object({
      convert: z.string().meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
      file: z.string().meta({ description: 'Your file.' }),
    }),
  ]),
})

export const putVoiceCancelAllHandler = defineHandler({})

export const getVoiceHistoryExportFilenameFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getVoiceHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: z.object({ date_from: z.string(), date_to: z.string() }),
})

export const getVoiceLangHandler = defineHandler({})

export const postVoicePriceHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your message.' }),
      country: z.string().meta({ description: 'The country of the recipient.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      lang: z
        .string()
        .meta({ description: 'au (string, required) - See section on available languages.' })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        })
        .exactOptional(),
      require_input: z
        .number()
        .meta({
          description:
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        })
        .exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
      voice: z.string().meta({ description: "Either 'female' or 'male'." }),
    })
    .meta({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              lang: 'en-au',
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
              voice: 'female',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              lang: 'en-au',
              list_id: 428,
              require_input: 1,
              schedule: 1436876011,
              source: 'php',
              voice: 'female',
            },
          ],
        },
      ],
    }),
})

export const getVoiceReceiptsHandler = defineHandler({})

export const postVoiceReceiptsHandler = defineHandler({
  json: z
    .object({
      url: z
        .string()
        .meta({
          description: "Your URL if using the push option or 'poll' if using the pull option.",
        }),
    })
    .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
})

export const putVoiceReceiptsReadDateBeforeDateBeforeHandler = defineHandler({
  param: z.object({
    date_before: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getVoiceReceiptsMessageIdHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})

export const postVoiceSendHandler = defineHandler({
  json: z
    .object({
      body: z.string().meta({ description: 'Your message.' }),
      country: z.string().meta({ description: 'The country of the recipient.' }).exactOptional(),
      custom_string: z
        .string()
        .meta({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        })
        .exactOptional(),
      lang: z
        .string()
        .meta({ description: 'au (string, required) - See section on available languages.' })
        .exactOptional(),
      list_id: z
        .number()
        .meta({
          description:
            "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
        })
        .exactOptional(),
      machine_detection: z
        .number()
        .meta({
          description:
            'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
        })
        .exactOptional(),
      require_input: z
        .number()
        .meta({
          description:
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        })
        .exactOptional(),
      schedule: z
        .number()
        .meta({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
        .exactOptional(),
      to: z
        .string()
        .meta({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
      voice: z.string().meta({ description: "Either 'female' or 'male'." }),
    })
    .meta({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              lang: 'en-au',
              machine_detection: 1,
              require_input: 1,
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
              voice: 'female',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              lang: 'en-au',
              list_id: 428,
              schedule: 1436876011,
              source: 'php',
              voice: 'female',
            },
          ],
        },
      ],
    }),
})

export const putVoiceMessageIdCancelHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
})
