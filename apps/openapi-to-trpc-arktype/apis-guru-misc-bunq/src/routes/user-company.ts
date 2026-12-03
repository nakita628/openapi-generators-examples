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
        'address_main?': AddressSchema.describe("The company's main address."),
        'address_postal?': AddressSchema.describe("The company's postal address."),
        'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
        'avatar?': AvatarSchema.describe("The company's avatar."),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'billing_contract?': type(BillingContractSubscriptionSchema)
          .array()
          .describe('The subscription of the company.'),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        'counter_bank_iban?': type('string').describe(
          "The company's other bank account IBAN, through which we verify it.",
        ),
        'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
        'created?': type('string').describe("The timestamp of the company object's creation."),
        'customer?': CustomerSchema.describe('The customer profile of the company.'),
        'customer_limit?': CustomerLimitSchema.describe('The customer limits of the company.'),
        'daily_limit_without_confirmation_login?': AmountSchema.describe(
          'The amount the company can pay in the session without asking for credentials.',
        ),
        'deny_reason?': type('string').describe('The user deny reason.'),
        'directors?': type(LabelUserSchema)
          .array()
          .describe("The existing bunq aliases for the company's directors."),
        'display_name?': type('string').describe("The company's display name."),
        'id?': type('number.integer').describe('The id of the modified company.'),
        'language?': type('string').describe(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'legal_form?': type('string').describe("The company's legal form."),
        'name?': type('string').describe('The company name.'),
        'notification_filters?': type(NotificationFilterSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
          ),
        'public_nick_name?': type('string').describe("The company's public nick name."),
        'public_uuid?': type('string').describe("The company's public UUID."),
        'region?': type('string').describe(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
        'sector_of_industry?': type('string').describe('The sector of industry.'),
        'session_timeout?': type('number.integer').describe(
          'The setting for the session timeout of the company in seconds.',
        ),
        'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
        'sub_status?': type('string').describe(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        'tax_resident?': type(TaxResidentSchema)
          .array()
          .describe("The user's tax residence numbers for different countries."),
        'type_of_business_entity?': type('string').describe('The type of business entity.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'updated?': type('string').describe("The timestamp of the company object's last update."),
        'version_terms_of_service?': type('string').describe(
          'The version of the terms of service accepted by the user.',
        ),
      }),
    )
    .output(UserCompanyUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCompanyUserCompanyIDName: t.procedure
    .input(type({ 'user-companyID': 'number.integer' }))
    .output(type(UserCompanyNameListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
