import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountBillingMethodEnumSchema,
  AccountOwnerChangeSchema,
  AccountSchema,
  AccountStateEnumSchema,
  AccountStripePaymentMethodAttachSchema,
  AccountStripePaymentMethodDetachSchema,
  AccountStripePaymentMethodGetSchema,
  AccountStripePaymentMethodSetDefaultSchema,
  AccountStripePaymentMethodsSchema,
  AccountStripeSetupAttemptGetSchema,
  AccountStripeSetupIntentCreateSchema,
  AccountStripeSetupIntentGetSchema,
  AccountStripeSetupIntentsGetSchema,
  AccountUserSchema,
  BlankEnumSchema,
  CountryCodeEnumSchema,
  DateFormatEnumSchema,
  DistanceUnitsEnumSchema,
  FeatureAddressAutosuggestProviderEnumSchema,
  LanguageEnumSchema,
  NestedAddressSchema,
  ObjectiveEnumSchema,
  PaginatedAccountListSchema,
  TaskExpiryStateEnumSchema,
  TimeFormatEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': 'string',
        'created_at__gt_or_isnull?': 'string',
        'created_at__gte?': 'string',
        'created_at__gte_or_isnull?': 'string',
        'created_at__lt?': 'string',
        'created_at__lt_or_isnull?': 'string',
        'created_at__lte?': 'string',
        'created_at__lte_or_isnull?': 'string',
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'page_size?': 'number.integer',
        'search?': 'string',
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': 'string',
        'updated_at__gt_or_isnull?': 'string',
        'updated_at__gte?': 'string',
        'updated_at__gte_or_isnull?': 'string',
        'updated_at__lt?': 'string',
        'updated_at__lt_or_isnull?': 'string',
        'updated_at__lte?': 'string',
        'updated_at__lte_or_isnull?': 'string',
      }),
    )
    .output(PaginatedAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'address?': type(NestedAddressSchema).or('null'),
        'assignee_proximity_radius?': 'number.integer >= 0 & number.integer <= 2147483647',
        'auto_assign_max_distance?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How far can a task be auto assigned to a worker in meters?'),
        'auto_assign_max_tasks?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How many tasks can be auto assigned to a worker?'),
        'auto_assign_optimize?': type('boolean').describe(
          'Check the optimizer results before assignment?',
        ),
        'auto_assign_orders?': 'boolean',
        'auto_assign_rotate?': type(type({}))
          .or('null')
          .describe(
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          ),
        'auto_assign_time_before?': 'string | null',
        'billing_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'billing_company?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        billing_method: AccountBillingMethodEnumSchema,
        'billing_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        calendar_task_template: 'string',
        'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
        custom_integration_url: 'string.url',
        dashboard_task_template: 'string',
        dashboard_worker_limit: 'number.integer',
        'date_format?': DateFormatEnumSchema,
        'distance_units?': DistanceUnitsEnumSchema,
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
        'feature_app_task_search?': 'boolean',
        feature_change_task_account: 'boolean',
        'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
        feature_geocoding_country_code: CountryCodeEnumSchema.describe(
          'Limit geocoding to the selected country.',
        ),
        'feature_navigation_app_selection?': 'boolean',
        'feature_navigation_use_address?': 'boolean',
        'feature_show_tutorial?': 'boolean',
        'feature_show_unassigned_to_workers?': 'boolean',
        'feature_task_accept?': 'boolean',
        'feature_task_created_sound?': 'boolean',
        'feature_task_reject?': 'boolean',
        'feature_tracker_reviews_allowed?': 'boolean',
        'language?': LanguageEnumSchema,
        managers: 'string.url',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'optimization_objective?': ObjectiveEnumSchema.describe(
          'Specify the default objective for your optimizationions',
        ),
        'optimize_after_create?': 'boolean',
        owner: 'string.url',
        'reference_autogenerate?': 'boolean',
        'reference_length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reference_offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reference_prefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'review_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        state: AccountStateEnumSchema,
        stripe_customer_id: 'string',
        stripe_payment_method_id: type('string').describe(
          'Reflects current default payment method. For reference only. ',
        ),
        'task_duration?': type({}),
        'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
        'task_expiry_duration_from_complete_before?': type(type({}))
          .or('null')
          .describe('HH:mm:ss'),
        'task_expiry_state?': TaskExpiryStateEnumSchema,
        'time_format?': TimeFormatEnumSchema,
        'timezone?': TimezoneEnumSchema,
        'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
        url: 'string.url',
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        workers: 'string.url',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'address?': type(NestedAddressSchema).or('null'),
        'assignee_proximity_radius?': 'number.integer >= 0 & number.integer <= 2147483647',
        'auto_assign_max_distance?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How far can a task be auto assigned to a worker in meters?'),
        'auto_assign_max_tasks?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How many tasks can be auto assigned to a worker?'),
        'auto_assign_optimize?': type('boolean').describe(
          'Check the optimizer results before assignment?',
        ),
        'auto_assign_orders?': 'boolean',
        'auto_assign_rotate?': type(type({}))
          .or('null')
          .describe(
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          ),
        'auto_assign_time_before?': 'string | null',
        'billing_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'billing_company?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'billing_method?': AccountBillingMethodEnumSchema,
        'billing_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'calendar_task_template?': 'string',
        'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
        'custom_integration_url?': 'string.url',
        'dashboard_task_template?': 'string',
        'dashboard_worker_limit?': 'number.integer',
        'date_format?': DateFormatEnumSchema,
        'distance_units?': DistanceUnitsEnumSchema,
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
        'feature_app_task_search?': 'boolean',
        'feature_change_task_account?': 'boolean',
        'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
        'feature_geocoding_country_code?': CountryCodeEnumSchema.describe(
          'Limit geocoding to the selected country.',
        ),
        'feature_navigation_app_selection?': 'boolean',
        'feature_navigation_use_address?': 'boolean',
        'feature_show_tutorial?': 'boolean',
        'feature_show_unassigned_to_workers?': 'boolean',
        'feature_task_accept?': 'boolean',
        'feature_task_created_sound?': 'boolean',
        'feature_task_reject?': 'boolean',
        'feature_tracker_reviews_allowed?': 'boolean',
        'language?': LanguageEnumSchema,
        'managers?': 'string.url',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'optimization_objective?': ObjectiveEnumSchema.describe(
          'Specify the default objective for your optimizationions',
        ),
        'optimize_after_create?': 'boolean',
        'owner?': 'string.url',
        'reference_autogenerate?': 'boolean',
        'reference_length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reference_offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reference_prefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'review_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
        'state?': AccountStateEnumSchema,
        'stripe_customer_id?': 'string',
        'stripe_payment_method_id?': type('string').describe(
          'Reflects current default payment method. For reference only. ',
        ),
        'task_duration?': type({}),
        'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
        'task_expiry_duration_from_complete_before?': type(type({}))
          .or('null')
          .describe('HH:mm:ss'),
        'task_expiry_state?': TaskExpiryStateEnumSchema,
        'time_format?': TimeFormatEnumSchema,
        'timezone?': TimezoneEnumSchema,
        'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
        'url?': 'string.url',
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'workers?': 'string.url',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdBraintreeCustomer: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdChangeOwner: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid', owner: 'string.url' }))
    .output(AccountOwnerChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdManagers: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdManagers: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        display_name: 'string',
        email: 'string.email',
        first_name: 'string',
        is_on_duty: 'boolean',
        last_name: 'string',
        phone: 'string',
        url: 'string.url',
      }),
    )
    .output(AccountUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdManagers: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeAttachPaymentMethod: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'set_default?': 'boolean',
        'stripe_customer_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
      }),
    )
    .output(AccountStripePaymentMethodAttachSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        payment_method_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(AccountStripeSetupIntentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        payment_method_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(AccountStripeSetupIntentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeDetachPaymentMethod: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
      }),
    )
    .output(AccountStripePaymentMethodDetachSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetPaymentMethod: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountStripePaymentMethodGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupAttempt: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountStripeSetupAttemptGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupIntent: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountStripeSetupIntentGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripePaymentMethods: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountStripePaymentMethodsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeSetDefaultPaymentMethod: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
      }),
    )
    .output(AccountStripePaymentMethodSetDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeSetupIntents: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountStripeSetupIntentsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdWorkers: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdWorkers: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        display_name: 'string',
        email: 'string.email',
        first_name: 'string',
        is_on_duty: 'boolean',
        last_name: 'string',
        phone: 'string',
        url: 'string.url',
      }),
    )
    .output(AccountUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdWorkers: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
