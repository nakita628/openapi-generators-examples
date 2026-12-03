import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  BillingAddressSchema,
  EmailSchema,
  LanguagePairSchema,
  OperationStatusSchema,
  ProfileSurveySchema,
  SocialMediaSchema,
  TagSchema,
  UserGroupSchema,
  UserLinksSchema,
  UserListSchema,
  UserSchema,
  VendorTagSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_type?': "'vendor' | 'all'",
        'search?': 'string',
        'email?': 'string',
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        'notify?': 'boolean',
        'billing?': BillingAddressSchema,
        'birthday?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'can_work_manual_files?': type('boolean').describe('\\@deprecated. use `vendor` key'),
        'city?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'client?': type({
          'corporate?': type({
            'email?': 'string',
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'logo?': 'string',
            'name?': 'string',
            'phone_number?': 'string',
          }),
          'nps?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'subjects?': type({
            '[string]': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
        'corporate_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'country?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix epoch time'),
        'do_not_contact?': 'boolean',
        'email?': 'string',
        'first_name?': 'string',
        'has_pwd?': 'boolean',
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_client?': 'boolean',
        'is_developer?': 'boolean',
        'is_proofreader?': type('boolean').describe('\\@deprecated. use `vendor` key'),
        'is_prospect?': 'boolean',
        'is_sales_person?': 'boolean',
        'is_vendor?': 'boolean',
        'language_pairs?': type(LanguagePairSchema)
          .array()
          .describe('\\@deprecated. use `vendor` key'),
        'last_name?': 'string',
        'last_seen_online_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix epoch time'),
        'links?': UserLinksSchema,
        'locale?': type('string').describe('User Locale'),
        'mailing?': AddressSchema,
        'name?': 'string',
        'native_language?': type('string').describe('\\@deprecated. Native language of user'),
        'nps?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('\\@deprecated. use /stats endpoint for the current nps value.'),
        'phone_number?': 'string',
        'profile_picture_path?': 'string',
        'social_media?': SocialMediaSchema,
        'state?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'status?': 'string',
        'street?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'timezone?': 'string',
        'tms_user_name?': type('string').describe('\\@deprecated. use `vendor` key'),
        'user_groups?': type(UserGroupSchema).array(),
        'vendor?': type({
          'can_work_manual_files?': 'boolean',
          'email_open_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'is_frozen?': 'boolean',
          'is_proofreader?': 'boolean',
          'language_pairs?': type(LanguagePairSchema).array(),
          'native_language?': type('string').describe('Native language of user'),
          'pam_tqs?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'paypal_email?': 'string',
          'profile_survey?': ProfileSurveySchema.describe('Vendor Profile Survey answers'),
          'require_1099?': 'boolean',
          'tags?': type(TagSchema).array(),
          'tms_user_name?': 'string',
          'vendor_type?': 'string',
        }),
        'zip_code?': type('string').describe(
          '\\@deprecated. use mailing or billing key. new key name is "zip".',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAvailableVendors: t.procedure
    .input(
      type({
        'with[]?': "'user'[]",
        'corporateId?': type('number').describe(
          'Corporate account ID to filter for vendor authorization',
        ),
        'manualWorkPermission?': type('boolean').describe(
          'Filter vendors for manual work permission',
        ),
        'sourceLanguage?': type('string').describe('Source language code'),
        'targetLanguages?': type('string[]').describe('List of target language codes.'),
        'types?': type("'translator' | 'proofreader' | 'both'")
          .array()
          .describe('List of vendor types'),
      }),
    )
    .output(UserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersFilter: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order_by?': 'string',
        'order?': 'string',
        'clients?': 'number.integer[]',
        'communication_channel?': 'string[]',
        'corporate_ids_for_auth?': 'number.integer[]',
        'corporates?': 'number.integer[]',
        'country?': 'string[]',
        'created_at?': 'string',
        'current_services?': 'string[]',
        'daily_proofreading_capacity?': 'number.integer',
        'daily_translation_capacity?': 'number.integer',
        'destination_languages?': 'number.integer[]',
        'dtp_software?': 'string[]',
        'email_address?': 'string',
        'experience?': 'string[]',
        'first_name?': 'string',
        'id?': 'number.integer[]',
        'is_certified_translator?': 'boolean',
        'is_sworn_translator?': 'boolean',
        'language_pairs?': 'number.integer[][]',
        'last_name?': 'string',
        'last_online?': 'string',
        'last_worked?': 'string',
        'memoq?': 'number.integer',
        'memsource?': 'number.integer',
        'min_tqs?': 'number',
        'omegat?': 'number.integer',
        'project_count?': 'number.integer',
        'proofreader_experience?': 'number.integer',
        'provides_creative_writing_service?': 'boolean',
        'provides_postedit_service?': 'boolean',
        'quote_file_subjects?': 'string[]',
        'reference?': 'string',
        'sdl_trados?': 'number.integer',
        'search?': 'string',
        'skype_id?': 'string',
        'smartcat?': 'number.integer',
        'smartling?': 'number.integer',
        'source_languages?': 'number.integer[]',
        'specialization?': 'string[]',
        'status?': 'string[]',
        'subtitle_edit?': 'number.integer',
        'subtitle_workshop?': 'number.integer',
        'translator_association?': 'string',
        'transsuite_2000?': 'number.integer',
        'user_working_timezone?': 'string[]',
        'vendor_profile_lsp?': 'string',
        'vendor_tags?': 'string[]',
        'vendor_type?': 'string[]',
        'vendor_working_timezone?': 'string[]',
        'word_count?': 'number.integer',
        'wordbee?': 'number.integer',
        'wordfast?': 'number.integer',
        'work_type?': 'string',
        'work_with?': 'string',
        'working_as?': 'string[]',
        'xbench?': 'number.integer',
        'xtm?': 'number.integer',
      }),
    )
    .output(UserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSendPasswordReminder: t.procedure
    .input(EmailSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTags: t.procedure.output(type(VendorTagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
