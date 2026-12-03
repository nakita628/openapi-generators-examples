import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  TaxResidentSchema,
  UserPersonReadSchema,
  UserPersonUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userPersonRouter = t.router({
  getUserPersonItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(UserPersonReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPersonItemId: t.procedure
    .input(
      type({
        itemId: 'number.integer',
        'subscription_type?': type('string').describe(
          'The subscription type the user should start on.',
        ),
        'first_name?': type('string').describe("The person's first name."),
        'middle_name?': type('string').describe("The person's middle name."),
        'last_name?': type('string').describe("The person's last name."),
        'public_nick_name?': type('string').describe('The public nick name for the person.'),
        'address_main?': AddressSchema.describe("The person's main address."),
        'address_postal?': AddressSchema.describe("The person's postal address."),
        'avatar_uuid?': type('string').describe("The public UUID of the user's avatar."),
        'tax_resident?': type(TaxResidentSchema)
          .array()
          .describe("The user's tax residence numbers for different countries."),
        'document_type?': type('string').describe(
          'The type of identification document the person registered with.',
        ),
        'document_number?': type('string').describe(
          'The identification document number the person registered with.',
        ),
        'document_country_of_issuance?': type('string').describe(
          'The country which issued the identification document the person registered with.',
        ),
        'document_front_attachment_id?': type('number.integer').describe(
          'The reference to the uploaded picture/scan of the front side of the identification document.',
        ),
        'document_back_attachment_id?': type('number.integer').describe(
          'The reference to the uploaded picture/scan of the back side of the identification document.',
        ),
        'date_of_birth?': type('string').describe(
          "The person's date of birth. Accepts ISO8601 date formats.",
        ),
        'nationality?': type('string').describe(
          "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
        ),
        'all_nationality?': type('string[]').describe("All of the person's nationalities."),
        'language?': type('string').describe(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'region?': type('string').describe(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
        'status?': type('string').describe(
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        ),
        'sub_status?': type('string').describe(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        'legal_guardian_alias?': PointerSchema.describe(
          'The legal guardian of the user. Required for minors.',
        ),
        'session_timeout?': type('number.integer').describe(
          'The setting for the session timeout of the user in seconds.',
        ),
        'daily_limit_without_confirmation_login?': AmountSchema.describe(
          'The amount the user can pay in the session without asking for credentials.',
        ),
        'display_name?': type('string').describe('The display name for the person.'),
        'signup_track_type?': type('string').describe(
          'The type of signup track the user is following.',
        ),
        'id?': type('number.integer').describe('The id of the modified person object.'),
        'created?': type('string').describe("The timestamp of the person object's creation."),
        'updated?': type('string').describe("The timestamp of the person object's last update."),
        'public_uuid?': type('string').describe("The person's public UUID."),
        'legal_name?': type('string').describe("The person's legal name."),
        'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
        'address_shipping?': AddressSchema.describe("The person's shipping address."),
        'place_of_birth?': type('string').describe("The person's place of birth."),
        'country_of_birth?': type('string').describe(
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        ),
        'avatar?': AvatarSchema.describe("The user's avatar."),
        'version_terms_of_service?': type('string').describe(
          'The version of the terms of service accepted by the user.',
        ),
        'notification_filters?': type(NotificationFilterSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
          ),
        'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
      }),
    )
    .output(UserPersonUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
