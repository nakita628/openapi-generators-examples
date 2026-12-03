import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AcceptableImportFieldsSchema = z.any().meta({ ref: 'Acceptable_Import_Fields' })

export type AcceptableImportFields = z.infer<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = z.any().meta({ ref: 'Account_Activation' })

export type AccountActivation = z.infer<typeof AccountActivationSchema>

export const AccountCollectionSchema = z.any().meta({ ref: 'Account_Collection' })

export type AccountCollection = z.infer<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = z.any().meta({ ref: 'Allowed_From_Email_Addresses' })

export type AllowedFromEmailAddresses = z.infer<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = z.any().meta({ ref: 'Buy_dedicated_number' })

export type BuyDedicatedNumber = z.infer<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = z.any().meta({ ref: 'CSV_Import_File_Preview' })

export type CSVImportFilePreview = z.infer<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = z.any().meta({ ref: 'Calculate_Price' })

export type CalculatePrice = z.infer<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = z
  .any()
  .meta({ ref: 'Calculate_Price_for_SMS_Campaign' })

export type CalculatePriceForSMSCampaign = z.infer<typeof CalculatePriceForSMSCampaignSchema>

export const CalculatePricingSchema = z.any().meta({ ref: 'Calculate_Pricing' })

export type CalculatePricing = z.infer<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = z.any().meta({ ref: 'Cancel_Scheduled_Messages' })

export type CancelScheduledMessages = z.infer<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = z.any().meta({ ref: 'Cancel_Voice_Calls' })

export type CancelVoiceCalls = z.infer<typeof CancelVoiceCallsSchema>

export const ContactSchema = z.any().meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const ContactCollectionSchema = z.any().meta({ ref: 'Contact_Collection' })

export type ContactCollection = z.infer<typeof ContactCollectionSchema>

export const ContactListSchema = z.any().meta({ ref: 'Contact_List' })

export type ContactList = z.infer<typeof ContactListSchema>

export const ContactListCollectionSchema = z.any().meta({ ref: 'Contact_List_Collection' })

export type ContactListCollection = z.infer<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = z.any().meta({ ref: 'Contact_Suggestions' })

export type ContactSuggestions = z.infer<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = z.any().meta({ ref: 'Country_Collection' })

export type CountryCollection = z.infer<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = z.any().meta({ ref: 'Create_SMS_Campaign' })

export type CreateSMSCampaign = z.infer<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = z.any().meta({ ref: 'Credit_Card_Info' })

export type CreditCardInfo = z.infer<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = z.any().meta({ ref: 'Delivery_Issues' })

export type DeliveryIssues = z.infer<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = z.any().meta({ ref: 'Delivery_Receipts' })

export type DeliveryReceipts = z.infer<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = z.any().meta({ ref: 'Detect_Address' })

export type DetectAddress = z.infer<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = z.any().meta({ ref: 'Direct_Mail_Campaign' })

export type DirectMailCampaign = z.infer<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = z.any().meta({ ref: 'Email-to-SMS_Allowed_Address' })

export type EmailToSMSAllowedAddress = z.infer<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = z
  .any()
  .meta({ ref: 'Email-to-SMS_Allowed_Address_-_Object' })

export type EmailToSMSAllowedAddressObject = z.infer<typeof EmailToSMSAllowedAddressObjectSchema>

export const EmailCampaignsSchema = z.any().meta({ ref: 'Email_Campaigns' })

export type EmailCampaigns = z.infer<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = z.any().meta({ ref: 'Email_Delivery_Receipt_Rules' })

export type EmailDeliveryReceiptRules = z.infer<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = z.any().meta({ ref: 'Existing_SMS_Campaigns' })

export type ExistingSMSCampaigns = z.infer<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = z.any().meta({ ref: 'Export_Contacts' })

export type ExportContacts = z.infer<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = z.any().meta({ ref: 'Export_Post_Letter_History' })

export type ExportPostLetterHistory = z.infer<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = z.any().meta({ ref: 'Export_Postcard_History' })

export type ExportPostcardHistory = z.infer<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = z.any().meta({ ref: 'Fax_Delivery_Receipt_Rules' })

export type FaxDeliveryReceiptRules = z.infer<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = z.any().meta({ ref: 'Fax_History' })

export type FaxHistory = z.infer<typeof FaxHistorySchema>

export const ForgotPasswordSchema = z.any().meta({ ref: 'Forgot_Password' })

export type ForgotPassword = z.infer<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = z.any().meta({ ref: 'Forgot_Username' })

export type ForgotUsername = z.infer<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = z.any().meta({ ref: 'Get_Country_Pricing' })

export type GetCountryPricing = z.infer<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = z.any().meta({ ref: 'Get_Post_Letter_History' })

export type GetPostLetterHistory = z.infer<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = z.any().meta({ ref: 'Get_Postcard_History' })

export type GetPostcardHistory = z.infer<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = z.any().meta({ ref: 'Get_SMS_Statistics' })

export type GetSMSStatistics = z.infer<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = z.any().meta({ ref: 'Get_Voice_Statistics' })

export type GetVoiceStatistics = z.infer<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = z.any().meta({ ref: 'Get_all_Dedicated_Numbers' })

export type GetAllDedicatedNumbers = z.infer<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = z.any().meta({ ref: 'Import_Contacts' })

export type ImportContacts = z.infer<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = z.any().meta({ ref: 'Inbound_Fax_Rules' })

export type InboundFaxRules = z.infer<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = z.any().meta({ ref: 'Inbound_MMS' })

export type InboundMMS = z.infer<typeof InboundMMSSchema>

export const InboundSMSSchema = z.any().meta({ ref: 'Inbound_SMS' })

export type InboundSMS = z.infer<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = z.any().meta({ ref: 'Inbound_SMS_Rules' })

export type InboundSMSRules = z.infer<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = z.any().meta({ ref: 'MMS_History' })

export type MMSHistory = z.infer<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = z.any().meta({ ref: 'Master_Template_Categories' })

export type MasterTemplateCategories = z.infer<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = z.any().meta({ ref: 'Master_Templates' })

export type MasterTemplates = z.infer<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = z.any().meta({ ref: 'Post_Code_Search' })

export type PostCodeSearch = z.infer<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = z.any().meta({ ref: 'Post_Return_Address' })

export type PostReturnAddress = z.infer<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = z.any().meta({ ref: 'Referral_Accounts' })

export type ReferralAccounts = z.infer<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = z.any().meta({ ref: 'Remove_Duplicate_Contacts' })

export type RemoveDuplicateContacts = z.infer<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = z.any().meta({ ref: 'Remove_Opted_Out_Contacts' })

export type RemoveOptedOutContacts = z.infer<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = z.any().meta({ ref: 'Reseller' })

export type Reseller = z.infer<typeof ResellerSchema>

export const ResellerAccountSchema = z.any().meta({ ref: 'Reseller_Account' })

export type ResellerAccount = z.infer<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = z.any().meta({ ref: 'Reseller_Accounts' })

export type ResellerAccounts = z.infer<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = z.any().meta({ ref: 'Reseller_Subdomain' })

export type ResellerSubdomain = z.infer<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = z.any().meta({ ref: 'SDK_Download' })

export type SDKDownload = z.infer<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = z.any().meta({ ref: 'SMS_Delivery_Receipt_Rules' })

export type SMSDeliveryReceiptRules = z.infer<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = z.any().meta({ ref: 'SMS_History' })

export type SMSHistory = z.infer<typeof SMSHistorySchema>

export const SearchContactsListsSchema = z.any().meta({ ref: 'Search_Contacts-Lists' })

export type SearchContactsLists = z.infer<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = z
  .any()
  .meta({ ref: 'Search_Dedicated_Numbers_by_Country' })

export type SearchDedicatedNumbersByCountry = z.infer<typeof SearchDedicatedNumbersByCountrySchema>

export const SendFaxSchema = z.any().meta({ ref: 'Send_Fax' })

export type SendFax = z.infer<typeof SendFaxSchema>

export const SendPostLetterSchema = z.any().meta({ ref: 'Send_Post_Letter' })

export type SendPostLetter = z.infer<typeof SendPostLetterSchema>

export const SendPostcardSchema = z.any().meta({ ref: 'Send_Postcard' })

export type SendPostcard = z.infer<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = z
  .any()
  .meta({ ref: 'Send_a_Voice_Call_-_Text-to-speech' })

export type SendAVoiceCallTextToSpeech = z.infer<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = z.any().meta({ ref: 'Send_an_MMS' })

export type SendAnMMS = z.infer<typeof SendAnMMSSchema>

export const SendAnSMSSchema = z.any().meta({ ref: 'Send_an_SMS' })

export type SendAnSMS = z.infer<typeof SendAnSMSSchema>

export const StrippedStringsSchema = z.any().meta({ ref: 'Stripped_Strings' })

export type StrippedStrings = z.infer<typeof StrippedStringsSchema>

export const SubaccountSchema = z.any().meta({ ref: 'Subaccount' })

export type Subaccount = z.infer<typeof SubaccountSchema>

export const SubaccountCollectionSchema = z.any().meta({ ref: 'Subaccount_Collection' })

export type SubaccountCollection = z.infer<typeof SubaccountCollectionSchema>

export const TemplatesSchema = z.any().meta({ ref: 'Templates' })

export type Templates = z.infer<typeof TemplatesSchema>

export const TimezonesSchema = z.any().meta({ ref: 'Timezones' })

export type Timezones = z.infer<typeof TimezonesSchema>

export const TransactionalEmailSchema = z.any().meta({ ref: 'Transactional_Email' })

export type TransactionalEmail = z.infer<typeof TransactionalEmailSchema>

export const TransferContactSchema = z.any().meta({ ref: 'Transfer_Contact' })

export type TransferContact = z.infer<typeof TransferContactSchema>

export const URLShorteningSchema = z.any().meta({ ref: 'URL_Shortening' })

export type URLShortening = z.infer<typeof URLShorteningSchema>

export const UploadImageSchema = z.any().meta({ ref: 'Upload_Image' })

export type UploadImage = z.infer<typeof UploadImageSchema>

export const UploadAFileSchema = z.any().meta({ ref: 'Upload_a_File' })

export type UploadAFile = z.infer<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = z.any().meta({ ref: 'User_Email_Templates' })

export type UserEmailTemplates = z.infer<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = z.any().meta({ ref: 'Verify_Forgot_Password' })

export type VerifyForgotPassword = z.infer<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = z.any().meta({ ref: 'Voice_Delivery_Receipt_Rules' })

export type VoiceDeliveryReceiptRules = z.infer<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = z.any().meta({ ref: 'Voice_History' })

export type VoiceHistory = z.infer<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = z.any().meta({ ref: 'Voice_Languages' })

export type VoiceLanguages = z.infer<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            url: z
              .string()
              .meta({
                description:
                  "Your URL if using the push option or 'poll' if using the pull option.",
              }),
          })
          .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            from_email_address_id: z
              .number()
              .meta({ description: 'The allowed email address id.' }),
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
      ),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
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
      ),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            address_city: z.string().meta({ description: 'Your address city.' }),
            address_country: z
              .string()
              .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
            address_line_1: z.string().meta({ description: 'Your address line 1.' }),
            address_line_2: z
              .string()
              .meta({ description: 'Your address line 2.' })
              .exactOptional(),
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
      ),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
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
      ),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            action: z.string().meta({ description: 'Action.' }),
            action_address: z.string().meta({ description: 'Action Address.' }),
            enabled: z.number().meta({ description: 'Enabled.' }),
            match_type: z
              .number()
              .meta({
                description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
              }),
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
      ),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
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
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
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
      ),
    },
  },
}
