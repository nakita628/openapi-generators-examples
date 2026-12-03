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

export const AcceptableImportFieldsSchema = Type.Any({ ref: 'Acceptable_Import_Fields' })

export type AcceptableImportFields = Static<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = Type.Any({ ref: 'Account_Activation' })

export type AccountActivation = Static<typeof AccountActivationSchema>

export const AccountCollectionSchema = Type.Any({ ref: 'Account_Collection' })

export type AccountCollection = Static<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = Type.Any({ ref: 'Allowed_From_Email_Addresses' })

export type AllowedFromEmailAddresses = Static<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = Type.Any({ ref: 'Buy_dedicated_number' })

export type BuyDedicatedNumber = Static<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = Type.Any({ ref: 'CSV_Import_File_Preview' })

export type CSVImportFilePreview = Static<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = Type.Any({ ref: 'Calculate_Price' })

export type CalculatePrice = Static<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = Type.Any({
  ref: 'Calculate_Price_for_SMS_Campaign',
})

export type CalculatePriceForSMSCampaign = Static<typeof CalculatePriceForSMSCampaignSchema>

export const CalculatePricingSchema = Type.Any({ ref: 'Calculate_Pricing' })

export type CalculatePricing = Static<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = Type.Any({ ref: 'Cancel_Scheduled_Messages' })

export type CancelScheduledMessages = Static<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = Type.Any({ ref: 'Cancel_Voice_Calls' })

export type CancelVoiceCalls = Static<typeof CancelVoiceCallsSchema>

export const ContactSchema = Type.Any({ ref: 'Contact' })

export type Contact = Static<typeof ContactSchema>

export const ContactCollectionSchema = Type.Any({ ref: 'Contact_Collection' })

export type ContactCollection = Static<typeof ContactCollectionSchema>

export const ContactListSchema = Type.Any({ ref: 'Contact_List' })

export type ContactList = Static<typeof ContactListSchema>

export const ContactListCollectionSchema = Type.Any({ ref: 'Contact_List_Collection' })

export type ContactListCollection = Static<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = Type.Any({ ref: 'Contact_Suggestions' })

export type ContactSuggestions = Static<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = Type.Any({ ref: 'Country_Collection' })

export type CountryCollection = Static<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = Type.Any({ ref: 'Create_SMS_Campaign' })

export type CreateSMSCampaign = Static<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = Type.Any({ ref: 'Credit_Card_Info' })

export type CreditCardInfo = Static<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = Type.Any({ ref: 'Delivery_Issues' })

export type DeliveryIssues = Static<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = Type.Any({ ref: 'Delivery_Receipts' })

export type DeliveryReceipts = Static<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = Type.Any({ ref: 'Detect_Address' })

export type DetectAddress = Static<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = Type.Any({ ref: 'Direct_Mail_Campaign' })

export type DirectMailCampaign = Static<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = Type.Any({ ref: 'Email-to-SMS_Allowed_Address' })

export type EmailToSMSAllowedAddress = Static<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = Type.Any({
  ref: 'Email-to-SMS_Allowed_Address_-_Object',
})

export type EmailToSMSAllowedAddressObject = Static<typeof EmailToSMSAllowedAddressObjectSchema>

export const EmailCampaignsSchema = Type.Any({ ref: 'Email_Campaigns' })

export type EmailCampaigns = Static<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = Type.Any({ ref: 'Email_Delivery_Receipt_Rules' })

export type EmailDeliveryReceiptRules = Static<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = Type.Any({ ref: 'Existing_SMS_Campaigns' })

export type ExistingSMSCampaigns = Static<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = Type.Any({ ref: 'Export_Contacts' })

export type ExportContacts = Static<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = Type.Any({ ref: 'Export_Post_Letter_History' })

export type ExportPostLetterHistory = Static<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = Type.Any({ ref: 'Export_Postcard_History' })

export type ExportPostcardHistory = Static<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = Type.Any({ ref: 'Fax_Delivery_Receipt_Rules' })

export type FaxDeliveryReceiptRules = Static<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = Type.Any({ ref: 'Fax_History' })

export type FaxHistory = Static<typeof FaxHistorySchema>

export const ForgotPasswordSchema = Type.Any({ ref: 'Forgot_Password' })

export type ForgotPassword = Static<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = Type.Any({ ref: 'Forgot_Username' })

export type ForgotUsername = Static<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = Type.Any({ ref: 'Get_Country_Pricing' })

export type GetCountryPricing = Static<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = Type.Any({ ref: 'Get_Post_Letter_History' })

export type GetPostLetterHistory = Static<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = Type.Any({ ref: 'Get_Postcard_History' })

export type GetPostcardHistory = Static<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = Type.Any({ ref: 'Get_SMS_Statistics' })

export type GetSMSStatistics = Static<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = Type.Any({ ref: 'Get_Voice_Statistics' })

export type GetVoiceStatistics = Static<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = Type.Any({ ref: 'Get_all_Dedicated_Numbers' })

export type GetAllDedicatedNumbers = Static<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = Type.Any({ ref: 'Import_Contacts' })

export type ImportContacts = Static<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = Type.Any({ ref: 'Inbound_Fax_Rules' })

export type InboundFaxRules = Static<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = Type.Any({ ref: 'Inbound_MMS' })

export type InboundMMS = Static<typeof InboundMMSSchema>

export const InboundSMSSchema = Type.Any({ ref: 'Inbound_SMS' })

export type InboundSMS = Static<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = Type.Any({ ref: 'Inbound_SMS_Rules' })

export type InboundSMSRules = Static<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = Type.Any({ ref: 'MMS_History' })

export type MMSHistory = Static<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = Type.Any({ ref: 'Master_Template_Categories' })

export type MasterTemplateCategories = Static<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = Type.Any({ ref: 'Master_Templates' })

export type MasterTemplates = Static<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = Type.Any({ ref: 'Post_Code_Search' })

export type PostCodeSearch = Static<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = Type.Any({ ref: 'Post_Return_Address' })

export type PostReturnAddress = Static<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = Type.Any({ ref: 'Referral_Accounts' })

export type ReferralAccounts = Static<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = Type.Any({ ref: 'Remove_Duplicate_Contacts' })

export type RemoveDuplicateContacts = Static<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = Type.Any({ ref: 'Remove_Opted_Out_Contacts' })

export type RemoveOptedOutContacts = Static<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = Type.Any({ ref: 'Reseller' })

export type Reseller = Static<typeof ResellerSchema>

export const ResellerAccountSchema = Type.Any({ ref: 'Reseller_Account' })

export type ResellerAccount = Static<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = Type.Any({ ref: 'Reseller_Accounts' })

export type ResellerAccounts = Static<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = Type.Any({ ref: 'Reseller_Subdomain' })

export type ResellerSubdomain = Static<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = Type.Any({ ref: 'SDK_Download' })

export type SDKDownload = Static<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = Type.Any({ ref: 'SMS_Delivery_Receipt_Rules' })

export type SMSDeliveryReceiptRules = Static<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = Type.Any({ ref: 'SMS_History' })

export type SMSHistory = Static<typeof SMSHistorySchema>

export const SearchContactsListsSchema = Type.Any({ ref: 'Search_Contacts-Lists' })

export type SearchContactsLists = Static<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = Type.Any({
  ref: 'Search_Dedicated_Numbers_by_Country',
})

export type SearchDedicatedNumbersByCountry = Static<typeof SearchDedicatedNumbersByCountrySchema>

export const SendFaxSchema = Type.Any({ ref: 'Send_Fax' })

export type SendFax = Static<typeof SendFaxSchema>

export const SendPostLetterSchema = Type.Any({ ref: 'Send_Post_Letter' })

export type SendPostLetter = Static<typeof SendPostLetterSchema>

export const SendPostcardSchema = Type.Any({ ref: 'Send_Postcard' })

export type SendPostcard = Static<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = Type.Any({
  ref: 'Send_a_Voice_Call_-_Text-to-speech',
})

export type SendAVoiceCallTextToSpeech = Static<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = Type.Any({ ref: 'Send_an_MMS' })

export type SendAnMMS = Static<typeof SendAnMMSSchema>

export const SendAnSMSSchema = Type.Any({ ref: 'Send_an_SMS' })

export type SendAnSMS = Static<typeof SendAnSMSSchema>

export const StrippedStringsSchema = Type.Any({ ref: 'Stripped_Strings' })

export type StrippedStrings = Static<typeof StrippedStringsSchema>

export const SubaccountSchema = Type.Any({ ref: 'Subaccount' })

export type Subaccount = Static<typeof SubaccountSchema>

export const SubaccountCollectionSchema = Type.Any({ ref: 'Subaccount_Collection' })

export type SubaccountCollection = Static<typeof SubaccountCollectionSchema>

export const TemplatesSchema = Type.Any({ ref: 'Templates' })

export type Templates = Static<typeof TemplatesSchema>

export const TimezonesSchema = Type.Any({ ref: 'Timezones' })

export type Timezones = Static<typeof TimezonesSchema>

export const TransactionalEmailSchema = Type.Any({ ref: 'Transactional_Email' })

export type TransactionalEmail = Static<typeof TransactionalEmailSchema>

export const TransferContactSchema = Type.Any({ ref: 'Transfer_Contact' })

export type TransferContact = Static<typeof TransferContactSchema>

export const URLShorteningSchema = Type.Any({ ref: 'URL_Shortening' })

export type URLShortening = Static<typeof URLShorteningSchema>

export const UploadImageSchema = Type.Any({ ref: 'Upload_Image' })

export type UploadImage = Static<typeof UploadImageSchema>

export const UploadAFileSchema = Type.Any({ ref: 'Upload_a_File' })

export type UploadAFile = Static<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = Type.Any({ ref: 'User_Email_Templates' })

export type UserEmailTemplates = Static<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = Type.Any({ ref: 'Verify_Forgot_Password' })

export type VerifyForgotPassword = Static<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = Type.Any({ ref: 'Voice_Delivery_Receipt_Rules' })

export type VoiceDeliveryReceiptRules = Static<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = Type.Any({ ref: 'Voice_History' })

export type VoiceHistory = Static<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = Type.Any({ ref: 'Voice_Languages' })

export type VoiceLanguages = Static<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              url: Type.String({
                description:
                  "Your URL if using the push option or 'poll' if using the pull option.",
              }),
            },
            { examples: [{ url: 'http://yourdomain.com' }] },
          ),
        ),
      ),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              from_email_address_id: Type.Number({ description: 'The allowed email address id.' }),
              from_name: Type.String({ description: 'The name that will appear on the email.' }),
              list_id: Type.Number({ description: 'The list id you want to access.' }),
              name: Type.String({ description: 'The name of the sender.' }),
              schedule: Type.Optional(
                Type.Number({
                  description:
                    'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
                }),
              ),
              subject: Type.String({ description: 'The subject of the email campaign.' }),
              template_id: Type.Number({ description: 'The template id you want to use.' }),
            },
            {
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
            },
          ),
        ),
      ),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              account_name: Type.String({ description: 'Your delivery to value.' }),
              country: Type.String({ description: 'Client country.' }),
              password: Type.String({ description: 'Your password.' }),
              user_email: Type.String({ description: 'Your email.' }),
              user_first_name: Type.String({ description: 'Your first name.' }),
              user_last_name: Type.String({ description: 'Your last name.' }),
              user_phone: Type.String({ description: 'Your phone number in E.164 format.' }),
              username: Type.String({ description: 'Your username.' }),
            },
            {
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
            },
          ),
        ),
      ),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              address_city: Type.String({ description: 'Your address city.' }),
              address_country: Type.String({
                description: 'Two-letter country code defined in ISO 3166.',
              }),
              address_line_1: Type.String({ description: 'Your address line 1.' }),
              address_line_2: Type.Optional(Type.String({ description: 'Your address line 2.' })),
              address_name: Type.String({ description: 'Your address name.' }),
              address_postal_code: Type.Number({ description: 'Your address postal code.' }),
              address_state: Type.String({ description: 'Your address state.' }),
            },
            {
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
            },
          ),
        ),
      ),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              action: Type.String({ description: 'Action' }),
              action_address: Type.String({ description: 'Action Address' }),
              dedicated_number: Type.String({ description: 'Decicated Number' }),
              enabled: Type.Number({ description: 'Enable' }),
              rule_name: Type.String({ description: 'Rule Name' }),
            },
            {
              examples: [
                {
                  action: 'EMAIL_FIXED',
                  action_address: 'email@domain.com',
                  dedicated_number: '+61298441484',
                  enabled: 1,
                  rule_name: 'Rule Name',
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              action: Type.String({ description: 'Action.' }),
              action_address: Type.String({ description: 'Action Address.' }),
              enabled: Type.Number({ description: 'Enabled.' }),
              match_type: Type.Number({
                description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
              }),
              rule_name: Type.String({ description: 'Rule Name.' }),
            },
            {
              examples: [
                {
                  action: 'EMAIL_FIXED',
                  action_address: 'john@doe.com',
                  enabled: 1,
                  match_type: 3,
                  rule_name: 'My Rule',
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              country: Type.Optional(Type.String({ description: 'Recipient country.' })),
              custom_string: Type.Optional(
                Type.String({
                  description:
                    'Your reference. Will be passed back with all replies and delivery reports.',
                }),
              ),
              file_url: Type.String({ description: 'Your URL to your PDF file.' }),
              from: Type.Optional(
                Type.String({ description: 'Your sender id. Must be a valid fax number.' }),
              ),
              from_email: Type.Optional(
                Type.String({
                  description: 'An email address where the reply should be emailed to.',
                }),
              ),
              list_id: Type.Optional(
                Type.Number({
                  description:
                    "Your list ID if sending to a whole list. Can be used instead of 'to'.",
                }),
              ),
              messages: Type.Array(Type.Any(), { description: 'Your messages.' }),
              schedule: Type.Optional(
                Type.Number({
                  description:
                    'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
                }),
              ),
              source: Type.Optional(
                Type.String({
                  description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
                }),
              ),
              to: Type.String({
                description:
                  'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
              }),
            },
            {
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
            },
          ),
        ),
      ),
    },
  },
}
