import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AcceptableImportFieldsSchema = type('unknown').configure({
  ref: 'Acceptable_Import_Fields',
})

export type AcceptableImportFields = typeof AcceptableImportFieldsSchema.infer

export const AccountActivationSchema = type('unknown').configure({ ref: 'Account_Activation' })

export type AccountActivation = typeof AccountActivationSchema.infer

export const AccountCollectionSchema = type('unknown').configure({ ref: 'Account_Collection' })

export type AccountCollection = typeof AccountCollectionSchema.infer

export const AllowedFromEmailAddressesSchema = type('unknown').configure({
  ref: 'Allowed_From_Email_Addresses',
})

export type AllowedFromEmailAddresses = typeof AllowedFromEmailAddressesSchema.infer

export const BuyDedicatedNumberSchema = type('unknown').configure({ ref: 'Buy_dedicated_number' })

export type BuyDedicatedNumber = typeof BuyDedicatedNumberSchema.infer

export const CSVImportFilePreviewSchema = type('unknown').configure({
  ref: 'CSV_Import_File_Preview',
})

export type CSVImportFilePreview = typeof CSVImportFilePreviewSchema.infer

export const CalculatePriceSchema = type('unknown').configure({ ref: 'Calculate_Price' })

export type CalculatePrice = typeof CalculatePriceSchema.infer

export const CalculatePriceForSMSCampaignSchema = type('unknown').configure({
  ref: 'Calculate_Price_for_SMS_Campaign',
})

export type CalculatePriceForSMSCampaign = typeof CalculatePriceForSMSCampaignSchema.infer

export const CalculatePricingSchema = type('unknown').configure({ ref: 'Calculate_Pricing' })

export type CalculatePricing = typeof CalculatePricingSchema.infer

export const CancelScheduledMessagesSchema = type('unknown').configure({
  ref: 'Cancel_Scheduled_Messages',
})

export type CancelScheduledMessages = typeof CancelScheduledMessagesSchema.infer

export const CancelVoiceCallsSchema = type('unknown').configure({ ref: 'Cancel_Voice_Calls' })

export type CancelVoiceCalls = typeof CancelVoiceCallsSchema.infer

export const ContactSchema = type('unknown').configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const ContactCollectionSchema = type('unknown').configure({ ref: 'Contact_Collection' })

export type ContactCollection = typeof ContactCollectionSchema.infer

export const ContactListSchema = type('unknown').configure({ ref: 'Contact_List' })

export type ContactList = typeof ContactListSchema.infer

export const ContactListCollectionSchema = type('unknown').configure({
  ref: 'Contact_List_Collection',
})

export type ContactListCollection = typeof ContactListCollectionSchema.infer

export const ContactSuggestionsSchema = type('unknown').configure({ ref: 'Contact_Suggestions' })

export type ContactSuggestions = typeof ContactSuggestionsSchema.infer

export const CountryCollectionSchema = type('unknown').configure({ ref: 'Country_Collection' })

export type CountryCollection = typeof CountryCollectionSchema.infer

export const CreateSMSCampaignSchema = type('unknown').configure({ ref: 'Create_SMS_Campaign' })

export type CreateSMSCampaign = typeof CreateSMSCampaignSchema.infer

export const CreditCardInfoSchema = type('unknown').configure({ ref: 'Credit_Card_Info' })

export type CreditCardInfo = typeof CreditCardInfoSchema.infer

export const DeliveryIssuesSchema = type('unknown').configure({ ref: 'Delivery_Issues' })

export type DeliveryIssues = typeof DeliveryIssuesSchema.infer

export const DeliveryReceiptsSchema = type('unknown').configure({ ref: 'Delivery_Receipts' })

export type DeliveryReceipts = typeof DeliveryReceiptsSchema.infer

export const DetectAddressSchema = type('unknown').configure({ ref: 'Detect_Address' })

export type DetectAddress = typeof DetectAddressSchema.infer

export const DirectMailCampaignSchema = type('unknown').configure({ ref: 'Direct_Mail_Campaign' })

export type DirectMailCampaign = typeof DirectMailCampaignSchema.infer

export const EmailToSMSAllowedAddressSchema = type('unknown').configure({
  ref: 'Email-to-SMS_Allowed_Address',
})

export type EmailToSMSAllowedAddress = typeof EmailToSMSAllowedAddressSchema.infer

export const EmailToSMSAllowedAddressObjectSchema = type('unknown').configure({
  ref: 'Email-to-SMS_Allowed_Address_-_Object',
})

export type EmailToSMSAllowedAddressObject = typeof EmailToSMSAllowedAddressObjectSchema.infer

export const EmailCampaignsSchema = type('unknown').configure({ ref: 'Email_Campaigns' })

export type EmailCampaigns = typeof EmailCampaignsSchema.infer

export const EmailDeliveryReceiptRulesSchema = type('unknown').configure({
  ref: 'Email_Delivery_Receipt_Rules',
})

export type EmailDeliveryReceiptRules = typeof EmailDeliveryReceiptRulesSchema.infer

export const ExistingSMSCampaignsSchema = type('unknown').configure({
  ref: 'Existing_SMS_Campaigns',
})

export type ExistingSMSCampaigns = typeof ExistingSMSCampaignsSchema.infer

export const ExportContactsSchema = type('unknown').configure({ ref: 'Export_Contacts' })

export type ExportContacts = typeof ExportContactsSchema.infer

export const ExportPostLetterHistorySchema = type('unknown').configure({
  ref: 'Export_Post_Letter_History',
})

export type ExportPostLetterHistory = typeof ExportPostLetterHistorySchema.infer

export const ExportPostcardHistorySchema = type('unknown').configure({
  ref: 'Export_Postcard_History',
})

export type ExportPostcardHistory = typeof ExportPostcardHistorySchema.infer

export const FaxDeliveryReceiptRulesSchema = type('unknown').configure({
  ref: 'Fax_Delivery_Receipt_Rules',
})

export type FaxDeliveryReceiptRules = typeof FaxDeliveryReceiptRulesSchema.infer

export const FaxHistorySchema = type('unknown').configure({ ref: 'Fax_History' })

export type FaxHistory = typeof FaxHistorySchema.infer

export const ForgotPasswordSchema = type('unknown').configure({ ref: 'Forgot_Password' })

export type ForgotPassword = typeof ForgotPasswordSchema.infer

export const ForgotUsernameSchema = type('unknown').configure({ ref: 'Forgot_Username' })

export type ForgotUsername = typeof ForgotUsernameSchema.infer

export const GetCountryPricingSchema = type('unknown').configure({ ref: 'Get_Country_Pricing' })

export type GetCountryPricing = typeof GetCountryPricingSchema.infer

export const GetPostLetterHistorySchema = type('unknown').configure({
  ref: 'Get_Post_Letter_History',
})

export type GetPostLetterHistory = typeof GetPostLetterHistorySchema.infer

export const GetPostcardHistorySchema = type('unknown').configure({ ref: 'Get_Postcard_History' })

export type GetPostcardHistory = typeof GetPostcardHistorySchema.infer

export const GetSMSStatisticsSchema = type('unknown').configure({ ref: 'Get_SMS_Statistics' })

export type GetSMSStatistics = typeof GetSMSStatisticsSchema.infer

export const GetVoiceStatisticsSchema = type('unknown').configure({ ref: 'Get_Voice_Statistics' })

export type GetVoiceStatistics = typeof GetVoiceStatisticsSchema.infer

export const GetAllDedicatedNumbersSchema = type('unknown').configure({
  ref: 'Get_all_Dedicated_Numbers',
})

export type GetAllDedicatedNumbers = typeof GetAllDedicatedNumbersSchema.infer

export const ImportContactsSchema = type('unknown').configure({ ref: 'Import_Contacts' })

export type ImportContacts = typeof ImportContactsSchema.infer

export const InboundFaxRulesSchema = type('unknown').configure({ ref: 'Inbound_Fax_Rules' })

export type InboundFaxRules = typeof InboundFaxRulesSchema.infer

export const InboundMMSSchema = type('unknown').configure({ ref: 'Inbound_MMS' })

export type InboundMMS = typeof InboundMMSSchema.infer

export const InboundSMSSchema = type('unknown').configure({ ref: 'Inbound_SMS' })

export type InboundSMS = typeof InboundSMSSchema.infer

export const InboundSMSRulesSchema = type('unknown').configure({ ref: 'Inbound_SMS_Rules' })

export type InboundSMSRules = typeof InboundSMSRulesSchema.infer

export const MMSHistorySchema = type('unknown').configure({ ref: 'MMS_History' })

export type MMSHistory = typeof MMSHistorySchema.infer

export const MasterTemplateCategoriesSchema = type('unknown').configure({
  ref: 'Master_Template_Categories',
})

export type MasterTemplateCategories = typeof MasterTemplateCategoriesSchema.infer

export const MasterTemplatesSchema = type('unknown').configure({ ref: 'Master_Templates' })

export type MasterTemplates = typeof MasterTemplatesSchema.infer

export const PostCodeSearchSchema = type('unknown').configure({ ref: 'Post_Code_Search' })

export type PostCodeSearch = typeof PostCodeSearchSchema.infer

export const PostReturnAddressSchema = type('unknown').configure({ ref: 'Post_Return_Address' })

export type PostReturnAddress = typeof PostReturnAddressSchema.infer

export const ReferralAccountsSchema = type('unknown').configure({ ref: 'Referral_Accounts' })

export type ReferralAccounts = typeof ReferralAccountsSchema.infer

export const RemoveDuplicateContactsSchema = type('unknown').configure({
  ref: 'Remove_Duplicate_Contacts',
})

export type RemoveDuplicateContacts = typeof RemoveDuplicateContactsSchema.infer

export const RemoveOptedOutContactsSchema = type('unknown').configure({
  ref: 'Remove_Opted_Out_Contacts',
})

export type RemoveOptedOutContacts = typeof RemoveOptedOutContactsSchema.infer

export const ResellerSchema = type('unknown').configure({ ref: 'Reseller' })

export type Reseller = typeof ResellerSchema.infer

export const ResellerAccountSchema = type('unknown').configure({ ref: 'Reseller_Account' })

export type ResellerAccount = typeof ResellerAccountSchema.infer

export const ResellerAccountsSchema = type('unknown').configure({ ref: 'Reseller_Accounts' })

export type ResellerAccounts = typeof ResellerAccountsSchema.infer

export const ResellerSubdomainSchema = type('unknown').configure({ ref: 'Reseller_Subdomain' })

export type ResellerSubdomain = typeof ResellerSubdomainSchema.infer

export const SDKDownloadSchema = type('unknown').configure({ ref: 'SDK_Download' })

export type SDKDownload = typeof SDKDownloadSchema.infer

export const SMSDeliveryReceiptRulesSchema = type('unknown').configure({
  ref: 'SMS_Delivery_Receipt_Rules',
})

export type SMSDeliveryReceiptRules = typeof SMSDeliveryReceiptRulesSchema.infer

export const SMSHistorySchema = type('unknown').configure({ ref: 'SMS_History' })

export type SMSHistory = typeof SMSHistorySchema.infer

export const SearchContactsListsSchema = type('unknown').configure({ ref: 'Search_Contacts-Lists' })

export type SearchContactsLists = typeof SearchContactsListsSchema.infer

export const SearchDedicatedNumbersByCountrySchema = type('unknown').configure({
  ref: 'Search_Dedicated_Numbers_by_Country',
})

export type SearchDedicatedNumbersByCountry = typeof SearchDedicatedNumbersByCountrySchema.infer

export const SendFaxSchema = type('unknown').configure({ ref: 'Send_Fax' })

export type SendFax = typeof SendFaxSchema.infer

export const SendPostLetterSchema = type('unknown').configure({ ref: 'Send_Post_Letter' })

export type SendPostLetter = typeof SendPostLetterSchema.infer

export const SendPostcardSchema = type('unknown').configure({ ref: 'Send_Postcard' })

export type SendPostcard = typeof SendPostcardSchema.infer

export const SendAVoiceCallTextToSpeechSchema = type('unknown').configure({
  ref: 'Send_a_Voice_Call_-_Text-to-speech',
})

export type SendAVoiceCallTextToSpeech = typeof SendAVoiceCallTextToSpeechSchema.infer

export const SendAnMMSSchema = type('unknown').configure({ ref: 'Send_an_MMS' })

export type SendAnMMS = typeof SendAnMMSSchema.infer

export const SendAnSMSSchema = type('unknown').configure({ ref: 'Send_an_SMS' })

export type SendAnSMS = typeof SendAnSMSSchema.infer

export const StrippedStringsSchema = type('unknown').configure({ ref: 'Stripped_Strings' })

export type StrippedStrings = typeof StrippedStringsSchema.infer

export const SubaccountSchema = type('unknown').configure({ ref: 'Subaccount' })

export type Subaccount = typeof SubaccountSchema.infer

export const SubaccountCollectionSchema = type('unknown').configure({
  ref: 'Subaccount_Collection',
})

export type SubaccountCollection = typeof SubaccountCollectionSchema.infer

export const TemplatesSchema = type('unknown').configure({ ref: 'Templates' })

export type Templates = typeof TemplatesSchema.infer

export const TimezonesSchema = type('unknown').configure({ ref: 'Timezones' })

export type Timezones = typeof TimezonesSchema.infer

export const TransactionalEmailSchema = type('unknown').configure({ ref: 'Transactional_Email' })

export type TransactionalEmail = typeof TransactionalEmailSchema.infer

export const TransferContactSchema = type('unknown').configure({ ref: 'Transfer_Contact' })

export type TransferContact = typeof TransferContactSchema.infer

export const URLShorteningSchema = type('unknown').configure({ ref: 'URL_Shortening' })

export type URLShortening = typeof URLShorteningSchema.infer

export const UploadImageSchema = type('unknown').configure({ ref: 'Upload_Image' })

export type UploadImage = typeof UploadImageSchema.infer

export const UploadAFileSchema = type('unknown').configure({ ref: 'Upload_a_File' })

export type UploadAFile = typeof UploadAFileSchema.infer

export const UserEmailTemplatesSchema = type('unknown').configure({ ref: 'User_Email_Templates' })

export type UserEmailTemplates = typeof UserEmailTemplatesSchema.infer

export const VerifyForgotPasswordSchema = type('unknown').configure({
  ref: 'Verify_Forgot_Password',
})

export type VerifyForgotPassword = typeof VerifyForgotPasswordSchema.infer

export const VoiceDeliveryReceiptRulesSchema = type('unknown').configure({
  ref: 'Voice_Delivery_Receipt_Rules',
})

export type VoiceDeliveryReceiptRules = typeof VoiceDeliveryReceiptRulesSchema.infer

export const VoiceHistorySchema = type('unknown').configure({ ref: 'Voice_History' })

export type VoiceHistory = typeof VoiceHistorySchema.infer

export const VoiceLanguagesSchema = type('unknown').configure({ ref: 'Voice_Languages' })

export type VoiceLanguages = typeof VoiceLanguagesSchema.infer

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          url: type('string').describe(
            "Your URL if using the push option or 'poll' if using the pull option.",
          ),
        }),
      ),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          from_email_address_id: type('number').describe('The allowed email address id.'),
          from_name: type('string').describe('The name that will appear on the email.'),
          list_id: type('number').describe('The list id you want to access.'),
          name: type('string').describe('The name of the sender.'),
          'schedule?': type('number').describe(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
          subject: type('string').describe('The subject of the email campaign.'),
          template_id: type('number').describe('The template id you want to use.'),
        }),
      ),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          account_name: type('string').describe('Your delivery to value.'),
          country: type('string').describe('Client country.'),
          password: type('string').describe('Your password.'),
          user_email: type('string').describe('Your email.'),
          user_first_name: type('string').describe('Your first name.'),
          user_last_name: type('string').describe('Your last name.'),
          user_phone: type('string').describe('Your phone number in E.164 format.'),
          username: type('string').describe('Your username.'),
        }),
      ),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          address_city: type('string').describe('Your address city.'),
          address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
          address_line_1: type('string').describe('Your address line 1.'),
          'address_line_2?': type('string').describe('Your address line 2.'),
          address_name: type('string').describe('Your address name.'),
          address_postal_code: type('number').describe('Your address postal code.'),
          address_state: type('string').describe('Your address state.'),
        }),
      ),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          action: type('string').describe('Action'),
          action_address: type('string').describe('Action Address'),
          dedicated_number: type('string').describe('Decicated Number'),
          enabled: type('number').describe('Enable'),
          rule_name: type('string').describe('Rule Name'),
        }),
      ),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          action: type('string').describe('Action.'),
          action_address: type('string').describe('Action Address.'),
          enabled: type('number').describe('Enabled.'),
          match_type: type('number').describe(
            'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          ),
          rule_name: type('string').describe('Rule Name.'),
        }),
      ),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'country?': type('string').describe('Recipient country.'),
          'custom_string?': type('string').describe(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
          file_url: type('string').describe('Your URL to your PDF file.'),
          'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
          'from_email?': type('string').describe(
            'An email address where the reply should be emailed to.',
          ),
          'list_id?': type('number').describe(
            "Your list ID if sending to a whole list. Can be used instead of 'to'.",
          ),
          messages: type('unknown[]').describe('Your messages.'),
          'schedule?': type('number').describe(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
          'source?': type('string').describe(
            "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
          ),
          to: type('string').describe(
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          ),
        }),
      ),
    },
  },
}
