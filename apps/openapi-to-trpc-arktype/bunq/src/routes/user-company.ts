import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  BillingContractSubscriptionSchema,
  CustomerLimitSchema,
  CustomerSchema,
  LabelUserSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  TaxResidentSchema,
  UboSchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userCompanyRouter = t.router({
  getUserCompanyUserCompanyIDName: t.procedure
    .input(type({ 'user-companyID': 'number.integer' }))
    .output(type(UserCompanyNameListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCompanyItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(UserCompanyReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserCompanyItemId: t.procedure
    .input(
      type({
        itemId: 'number.integer',
        'name?': type('string').describe('The company name.'),
        'public_nick_name?': type('string').describe("The company's public nick name."),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'address_main?': AddressSchema.describe("The company's main address."),
        'address_postal?': AddressSchema.describe("The company's postal address."),
        'language?': type('string').describe(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'region?': type('string').describe(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        'legal_form?': type('string').describe("The company's legal form."),
        'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
        'sub_status?': type('string').describe(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        'session_timeout?': type('number.integer').describe(
          'The setting for the session timeout of the company in seconds.',
        ),
        'daily_limit_without_confirmation_login?': AmountSchema.describe(
          'The amount the company can pay in the session without asking for credentials.',
        ),
        'id?': type('number.integer').describe('The id of the modified company.'),
        'created?': type('string').describe("The timestamp of the company object's creation."),
        'updated?': type('string').describe("The timestamp of the company object's last update."),
        'public_uuid?': type('string').describe("The company's public UUID."),
        'display_name?': type('string').describe("The company's display name."),
        'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
        'type_of_business_entity?': type('string').describe('The type of business entity.'),
        'sector_of_industry?': type('string').describe('The sector of industry.'),
        'counter_bank_iban?': type('string').describe(
          "The company's other bank account IBAN, through which we verify it.",
        ),
        'avatar?': AvatarSchema.describe("The company's avatar."),
        'address_shipping?': AddressSchema.describe("The company's shipping address."),
        'version_terms_of_service?': type('string').describe(
          'The version of the terms of service accepted by the user.',
        ),
        'directors?': type(LabelUserSchema)
          .array()
          .describe("The existing bunq aliases for the company's directors."),
        'notification_filters?': type(NotificationFilterSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
          ),
        'customer?': CustomerSchema.describe('The customer profile of the company.'),
        'customer_limit?': CustomerLimitSchema.describe('The customer limits of the company.'),
        'billing_contract?': type(BillingContractSubscriptionSchema)
          .array()
          .describe('The subscription of the company.'),
        'deny_reason?': type('string').describe('The user deny reason.'),
        'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
        'tax_resident?': type(TaxResidentSchema)
          .array()
          .describe("The user's tax residence numbers for different countries."),
      }),
    )
    .output(UserCompanyUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
