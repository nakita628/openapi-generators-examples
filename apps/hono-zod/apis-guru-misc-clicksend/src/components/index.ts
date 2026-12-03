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
