import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcceptableImportFieldsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Acceptable_Import_Fields' }),
)

export type AcceptableImportFields = v.InferOutput<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = v.pipe(v.any(), v.metadata({ ref: 'Account_Activation' }))

export type AccountActivation = v.InferOutput<typeof AccountActivationSchema>

export const AccountCollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Account_Collection' }))

export type AccountCollection = v.InferOutput<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Allowed_From_Email_Addresses' }),
)

export type AllowedFromEmailAddresses = v.InferOutput<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = v.pipe(v.any(), v.metadata({ ref: 'Buy_dedicated_number' }))

export type BuyDedicatedNumber = v.InferOutput<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CSV_Import_File_Preview' }),
)

export type CSVImportFilePreview = v.InferOutput<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = v.pipe(v.any(), v.metadata({ ref: 'Calculate_Price' }))

export type CalculatePrice = v.InferOutput<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Calculate_Price_for_SMS_Campaign' }),
)

export type CalculatePriceForSMSCampaign = v.InferOutput<typeof CalculatePriceForSMSCampaignSchema>

export const CalculatePricingSchema = v.pipe(v.any(), v.metadata({ ref: 'Calculate_Pricing' }))

export type CalculatePricing = v.InferOutput<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Cancel_Scheduled_Messages' }),
)

export type CancelScheduledMessages = v.InferOutput<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = v.pipe(v.any(), v.metadata({ ref: 'Cancel_Voice_Calls' }))

export type CancelVoiceCalls = v.InferOutput<typeof CancelVoiceCallsSchema>

export const ContactSchema = v.pipe(v.any(), v.metadata({ ref: 'Contact' }))

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactCollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Contact_Collection' }))

export type ContactCollection = v.InferOutput<typeof ContactCollectionSchema>

export const ContactListSchema = v.pipe(v.any(), v.metadata({ ref: 'Contact_List' }))

export type ContactList = v.InferOutput<typeof ContactListSchema>

export const ContactListCollectionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Contact_List_Collection' }),
)

export type ContactListCollection = v.InferOutput<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = v.pipe(v.any(), v.metadata({ ref: 'Contact_Suggestions' }))

export type ContactSuggestions = v.InferOutput<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Country_Collection' }))

export type CountryCollection = v.InferOutput<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = v.pipe(v.any(), v.metadata({ ref: 'Create_SMS_Campaign' }))

export type CreateSMSCampaign = v.InferOutput<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = v.pipe(v.any(), v.metadata({ ref: 'Credit_Card_Info' }))

export type CreditCardInfo = v.InferOutput<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = v.pipe(v.any(), v.metadata({ ref: 'Delivery_Issues' }))

export type DeliveryIssues = v.InferOutput<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = v.pipe(v.any(), v.metadata({ ref: 'Delivery_Receipts' }))

export type DeliveryReceipts = v.InferOutput<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = v.pipe(v.any(), v.metadata({ ref: 'Detect_Address' }))

export type DetectAddress = v.InferOutput<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = v.pipe(v.any(), v.metadata({ ref: 'Direct_Mail_Campaign' }))

export type DirectMailCampaign = v.InferOutput<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Email-to-SMS_Allowed_Address' }),
)

export type EmailToSMSAllowedAddress = v.InferOutput<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Email-to-SMS_Allowed_Address_-_Object' }),
)

export type EmailToSMSAllowedAddressObject = v.InferOutput<
  typeof EmailToSMSAllowedAddressObjectSchema
>

export const EmailCampaignsSchema = v.pipe(v.any(), v.metadata({ ref: 'Email_Campaigns' }))

export type EmailCampaigns = v.InferOutput<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Email_Delivery_Receipt_Rules' }),
)

export type EmailDeliveryReceiptRules = v.InferOutput<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Existing_SMS_Campaigns' }),
)

export type ExistingSMSCampaigns = v.InferOutput<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = v.pipe(v.any(), v.metadata({ ref: 'Export_Contacts' }))

export type ExportContacts = v.InferOutput<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Export_Post_Letter_History' }),
)

export type ExportPostLetterHistory = v.InferOutput<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Export_Postcard_History' }),
)

export type ExportPostcardHistory = v.InferOutput<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Fax_Delivery_Receipt_Rules' }),
)

export type FaxDeliveryReceiptRules = v.InferOutput<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Fax_History' }))

export type FaxHistory = v.InferOutput<typeof FaxHistorySchema>

export const ForgotPasswordSchema = v.pipe(v.any(), v.metadata({ ref: 'Forgot_Password' }))

export type ForgotPassword = v.InferOutput<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = v.pipe(v.any(), v.metadata({ ref: 'Forgot_Username' }))

export type ForgotUsername = v.InferOutput<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Country_Pricing' }))

export type GetCountryPricing = v.InferOutput<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Get_Post_Letter_History' }),
)

export type GetPostLetterHistory = v.InferOutput<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Postcard_History' }))

export type GetPostcardHistory = v.InferOutput<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_SMS_Statistics' }))

export type GetSMSStatistics = v.InferOutput<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = v.pipe(v.any(), v.metadata({ ref: 'Get_Voice_Statistics' }))

export type GetVoiceStatistics = v.InferOutput<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Get_all_Dedicated_Numbers' }),
)

export type GetAllDedicatedNumbers = v.InferOutput<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = v.pipe(v.any(), v.metadata({ ref: 'Import_Contacts' }))

export type ImportContacts = v.InferOutput<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = v.pipe(v.any(), v.metadata({ ref: 'Inbound_Fax_Rules' }))

export type InboundFaxRules = v.InferOutput<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = v.pipe(v.any(), v.metadata({ ref: 'Inbound_MMS' }))

export type InboundMMS = v.InferOutput<typeof InboundMMSSchema>

export const InboundSMSSchema = v.pipe(v.any(), v.metadata({ ref: 'Inbound_SMS' }))

export type InboundSMS = v.InferOutput<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = v.pipe(v.any(), v.metadata({ ref: 'Inbound_SMS_Rules' }))

export type InboundSMSRules = v.InferOutput<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'MMS_History' }))

export type MMSHistory = v.InferOutput<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Master_Template_Categories' }),
)

export type MasterTemplateCategories = v.InferOutput<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = v.pipe(v.any(), v.metadata({ ref: 'Master_Templates' }))

export type MasterTemplates = v.InferOutput<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = v.pipe(v.any(), v.metadata({ ref: 'Post_Code_Search' }))

export type PostCodeSearch = v.InferOutput<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = v.pipe(v.any(), v.metadata({ ref: 'Post_Return_Address' }))

export type PostReturnAddress = v.InferOutput<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = v.pipe(v.any(), v.metadata({ ref: 'Referral_Accounts' }))

export type ReferralAccounts = v.InferOutput<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Remove_Duplicate_Contacts' }),
)

export type RemoveDuplicateContacts = v.InferOutput<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Remove_Opted_Out_Contacts' }),
)

export type RemoveOptedOutContacts = v.InferOutput<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = v.pipe(v.any(), v.metadata({ ref: 'Reseller' }))

export type Reseller = v.InferOutput<typeof ResellerSchema>

export const ResellerAccountSchema = v.pipe(v.any(), v.metadata({ ref: 'Reseller_Account' }))

export type ResellerAccount = v.InferOutput<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = v.pipe(v.any(), v.metadata({ ref: 'Reseller_Accounts' }))

export type ResellerAccounts = v.InferOutput<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = v.pipe(v.any(), v.metadata({ ref: 'Reseller_Subdomain' }))

export type ResellerSubdomain = v.InferOutput<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = v.pipe(v.any(), v.metadata({ ref: 'SDK_Download' }))

export type SDKDownload = v.InferOutput<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SMS_Delivery_Receipt_Rules' }),
)

export type SMSDeliveryReceiptRules = v.InferOutput<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'SMS_History' }))

export type SMSHistory = v.InferOutput<typeof SMSHistorySchema>

export const SearchContactsListsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Search_Contacts-Lists' }),
)

export type SearchContactsLists = v.InferOutput<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Search_Dedicated_Numbers_by_Country' }),
)

export type SearchDedicatedNumbersByCountry = v.InferOutput<
  typeof SearchDedicatedNumbersByCountrySchema
>

export const SendFaxSchema = v.pipe(v.any(), v.metadata({ ref: 'Send_Fax' }))

export type SendFax = v.InferOutput<typeof SendFaxSchema>

export const SendPostLetterSchema = v.pipe(v.any(), v.metadata({ ref: 'Send_Post_Letter' }))

export type SendPostLetter = v.InferOutput<typeof SendPostLetterSchema>

export const SendPostcardSchema = v.pipe(v.any(), v.metadata({ ref: 'Send_Postcard' }))

export type SendPostcard = v.InferOutput<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Send_a_Voice_Call_-_Text-to-speech' }),
)

export type SendAVoiceCallTextToSpeech = v.InferOutput<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = v.pipe(v.any(), v.metadata({ ref: 'Send_an_MMS' }))

export type SendAnMMS = v.InferOutput<typeof SendAnMMSSchema>

export const SendAnSMSSchema = v.pipe(v.any(), v.metadata({ ref: 'Send_an_SMS' }))

export type SendAnSMS = v.InferOutput<typeof SendAnSMSSchema>

export const StrippedStringsSchema = v.pipe(v.any(), v.metadata({ ref: 'Stripped_Strings' }))

export type StrippedStrings = v.InferOutput<typeof StrippedStringsSchema>

export const SubaccountSchema = v.pipe(v.any(), v.metadata({ ref: 'Subaccount' }))

export type Subaccount = v.InferOutput<typeof SubaccountSchema>

export const SubaccountCollectionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Subaccount_Collection' }),
)

export type SubaccountCollection = v.InferOutput<typeof SubaccountCollectionSchema>

export const TemplatesSchema = v.pipe(v.any(), v.metadata({ ref: 'Templates' }))

export type Templates = v.InferOutput<typeof TemplatesSchema>

export const TimezonesSchema = v.pipe(v.any(), v.metadata({ ref: 'Timezones' }))

export type Timezones = v.InferOutput<typeof TimezonesSchema>

export const TransactionalEmailSchema = v.pipe(v.any(), v.metadata({ ref: 'Transactional_Email' }))

export type TransactionalEmail = v.InferOutput<typeof TransactionalEmailSchema>

export const TransferContactSchema = v.pipe(v.any(), v.metadata({ ref: 'Transfer_Contact' }))

export type TransferContact = v.InferOutput<typeof TransferContactSchema>

export const URLShorteningSchema = v.pipe(v.any(), v.metadata({ ref: 'URL_Shortening' }))

export type URLShortening = v.InferOutput<typeof URLShorteningSchema>

export const UploadImageSchema = v.pipe(v.any(), v.metadata({ ref: 'Upload_Image' }))

export type UploadImage = v.InferOutput<typeof UploadImageSchema>

export const UploadAFileSchema = v.pipe(v.any(), v.metadata({ ref: 'Upload_a_File' }))

export type UploadAFile = v.InferOutput<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = v.pipe(v.any(), v.metadata({ ref: 'User_Email_Templates' }))

export type UserEmailTemplates = v.InferOutput<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Verify_Forgot_Password' }),
)

export type VerifyForgotPassword = v.InferOutput<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Voice_Delivery_Receipt_Rules' }),
)

export type VoiceDeliveryReceiptRules = v.InferOutput<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Voice_History' }))

export type VoiceHistory = v.InferOutput<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = v.pipe(v.any(), v.metadata({ ref: 'Voice_Languages' }))

export type VoiceLanguages = v.InferOutput<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            url: v.pipe(
              v.string(),
              v.description(
                "Your URL if using the push option or 'poll' if using the pull option.",
              ),
            ),
          }),
          v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
        ),
      ),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            from_email_address_id: v.pipe(
              v.number(),
              v.description('The allowed email address id.'),
            ),
            from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
            list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
            name: v.pipe(v.string(), v.description('The name of the sender.')),
            schedule: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
                ),
              ),
            ),
            subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
            template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
          }),
          v.metadata({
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
      ),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
            country: v.pipe(v.string(), v.description('Client country.')),
            password: v.pipe(v.string(), v.description('Your password.')),
            user_email: v.pipe(v.string(), v.description('Your email.')),
            user_first_name: v.pipe(v.string(), v.description('Your first name.')),
            user_last_name: v.pipe(v.string(), v.description('Your last name.')),
            user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
            username: v.pipe(v.string(), v.description('Your username.')),
          }),
          v.metadata({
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
      ),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            address_city: v.pipe(v.string(), v.description('Your address city.')),
            address_country: v.pipe(
              v.string(),
              v.description('Two-letter country code defined in ISO 3166.'),
            ),
            address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
            address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
            address_name: v.pipe(v.string(), v.description('Your address name.')),
            address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
            address_state: v.pipe(v.string(), v.description('Your address state.')),
          }),
          v.metadata({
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
      ),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            action: v.pipe(v.string(), v.description('Action')),
            action_address: v.pipe(v.string(), v.description('Action Address')),
            dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
            enabled: v.pipe(v.number(), v.description('Enable')),
            rule_name: v.pipe(v.string(), v.description('Rule Name')),
          }),
          v.metadata({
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
      ),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            action: v.pipe(v.string(), v.description('Action.')),
            action_address: v.pipe(v.string(), v.description('Action Address.')),
            enabled: v.pipe(v.number(), v.description('Enabled.')),
            match_type: v.pipe(
              v.number(),
              v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
            ),
            rule_name: v.pipe(v.string(), v.description('Rule Name.')),
          }),
          v.metadata({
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
      ),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
            custom_string: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Your reference. Will be passed back with all replies and delivery reports.',
                ),
              ),
            ),
            file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
            from: v.optional(
              v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
            ),
            from_email: v.optional(
              v.pipe(
                v.string(),
                v.description('An email address where the reply should be emailed to.'),
              ),
            ),
            list_id: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
                ),
              ),
            ),
            messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
            schedule: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
                ),
              ),
            ),
            source: v.optional(
              v.pipe(
                v.string(),
                v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
              ),
            ),
            to: v.pipe(
              v.string(),
              v.description(
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
              ),
            ),
          }),
          v.metadata({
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
      ),
    },
  },
}
