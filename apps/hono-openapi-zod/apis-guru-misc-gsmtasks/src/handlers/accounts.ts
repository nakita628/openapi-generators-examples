import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountSchema,
  AccountBillingMethodEnumSchema,
  AccountOwnerChangeSchema,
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
  LocationTypeEnumSchema,
  ObjectiveEnumSchema,
  PaginatedAccountListSchema,
  PatchedAccountSchema,
  TaskExpiryStateEnumSchema,
  TimeFormatEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/',
    describeRoute({
      operationId: 'accounts_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedAccountListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedAccountListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator(
      'query',
      z.object({
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/',
    describeRoute({
      operationId: 'accounts_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/',
    describeRoute({
      operationId: 'accounts_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountSchema),
    validator(
      'form',
      z.object({
        address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        assignee_proximity_radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        auto_assign_max_distance: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable()
              .meta({ description: 'How far can a task be auto assigned to a worker in meters?' }),
          )
          .exactOptional(),
        auto_assign_max_tasks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable()
              .meta({ description: 'How many tasks can be auto assigned to a worker?' }),
          )
          .exactOptional(),
        auto_assign_optimize: z
          .stringbool()
          .meta({ description: 'Check the optimizer results before assignment?' })
          .exactOptional(),
        auto_assign_orders: z.stringbool().exactOptional(),
        auto_assign_rotate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({})
              .nullable()
              .meta({
                description:
                  'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
              }),
          )
          .exactOptional(),
        auto_assign_time_before: z.string().nullable().exactOptional(),
        billing_address: z.string().max(200).exactOptional(),
        billing_company: z.string().max(100).exactOptional(),
        billing_country: z.string().max(100).exactOptional(),
        billing_email: z.email().max(254).exactOptional(),
        billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }),
        billing_name: z.string().max(100).exactOptional(),
        billing_phone: z.string().max(20).exactOptional(),
        billing_vatin: z.string().max(20).exactOptional(),
        calendar_task_template: z.string().meta({ readOnly: true }),
        country_code: z.union([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
        custom_integration_url: z.url().meta({ readOnly: true }),
        dashboard_task_template: z.string().meta({ readOnly: true }),
        dashboard_worker_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true }),
        date_format: DateFormatEnumSchema.exactOptional(),
        distance_units: DistanceUnitsEnumSchema.exactOptional(),
        email: z.email().max(254).exactOptional(),
        feature_address_autosuggest_provider:
          FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
        feature_app_task_search: z.stringbool().exactOptional(),
        feature_change_task_account: z.stringbool().meta({ readOnly: true }),
        feature_document_signing: z
          .stringbool()
          .meta({ description: 'Allow choosing documents to sign.' })
          .exactOptional(),
        feature_geocoding_country_code: CountryCodeEnumSchema.meta({
          description: 'Limit geocoding to the selected country.',
          readOnly: true,
        }),
        feature_navigation_app_selection: z.stringbool().exactOptional(),
        feature_navigation_use_address: z.stringbool().exactOptional(),
        feature_show_tutorial: z.stringbool().exactOptional(),
        feature_show_unassigned_to_workers: z.stringbool().exactOptional(),
        feature_task_accept: z.stringbool().exactOptional(),
        feature_task_created_sound: z.stringbool().exactOptional(),
        feature_task_reject: z.stringbool().exactOptional(),
        feature_tracker_reviews_allowed: z.stringbool().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        language: LanguageEnumSchema.exactOptional(),
        managers: z.url().meta({ readOnly: true }),
        name: z.string().max(100),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        optimization_objective: ObjectiveEnumSchema.meta({
          description: 'Specify the default objective for your optimizationions',
        }).exactOptional(),
        optimize_after_create: z.stringbool().exactOptional(),
        owner: z.url().meta({ readOnly: true }),
        reference_autogenerate: z.stringbool().exactOptional(),
        reference_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .exactOptional(),
        reference_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .exactOptional(),
        reference_prefix: z.string().max(50).exactOptional(),
        registry_code: z.string().max(20).exactOptional(),
        review_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        route_end_address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        route_start_address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true }),
        state: AccountStateEnumSchema.meta({ readOnly: true }),
        stripe_customer_id: z.string().meta({ readOnly: true }),
        stripe_payment_method_id: z
          .string()
          .meta({
            description: 'Reflects current default payment method. For reference only. ',
            readOnly: true,
          }),
        task_duration: z.object({}).exactOptional(),
        task_expiry_duration_from_complete_after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
          )
          .exactOptional(),
        task_expiry_duration_from_complete_before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
          )
          .exactOptional(),
        task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
        time_format: TimeFormatEnumSchema.exactOptional(),
        timezone: TimezoneEnumSchema.exactOptional(),
        type: z.union([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
        url: z.url().meta({ readOnly: true }),
        vatin: z.string().max(20).exactOptional(),
        website: z.string().max(200).exactOptional(),
        workers: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id/',
    describeRoute({
      operationId: 'accounts_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedAccountSchema),
    validator(
      'form',
      z.object({
        address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        assignee_proximity_radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        auto_assign_max_distance: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable()
              .meta({ description: 'How far can a task be auto assigned to a worker in meters?' }),
          )
          .exactOptional(),
        auto_assign_max_tasks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable()
              .meta({ description: 'How many tasks can be auto assigned to a worker?' }),
          )
          .exactOptional(),
        auto_assign_optimize: z
          .stringbool()
          .meta({ description: 'Check the optimizer results before assignment?' })
          .exactOptional(),
        auto_assign_orders: z.stringbool().exactOptional(),
        auto_assign_rotate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({})
              .nullable()
              .meta({
                description:
                  'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
              }),
          )
          .exactOptional(),
        auto_assign_time_before: z.string().nullable().exactOptional(),
        billing_address: z.string().max(200).exactOptional(),
        billing_company: z.string().max(100).exactOptional(),
        billing_country: z.string().max(100).exactOptional(),
        billing_email: z.email().max(254).exactOptional(),
        billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
        billing_name: z.string().max(100).exactOptional(),
        billing_phone: z.string().max(20).exactOptional(),
        billing_vatin: z.string().max(20).exactOptional(),
        calendar_task_template: z.string().meta({ readOnly: true }).exactOptional(),
        country_code: z.union([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
        custom_integration_url: z.url().meta({ readOnly: true }).exactOptional(),
        dashboard_task_template: z.string().meta({ readOnly: true }).exactOptional(),
        dashboard_worker_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true })
          .exactOptional(),
        date_format: DateFormatEnumSchema.exactOptional(),
        distance_units: DistanceUnitsEnumSchema.exactOptional(),
        email: z.email().max(254).exactOptional(),
        feature_address_autosuggest_provider:
          FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
        feature_app_task_search: z.stringbool().exactOptional(),
        feature_change_task_account: z.stringbool().meta({ readOnly: true }).exactOptional(),
        feature_document_signing: z
          .stringbool()
          .meta({ description: 'Allow choosing documents to sign.' })
          .exactOptional(),
        feature_geocoding_country_code: CountryCodeEnumSchema.meta({
          description: 'Limit geocoding to the selected country.',
          readOnly: true,
        }).exactOptional(),
        feature_navigation_app_selection: z.stringbool().exactOptional(),
        feature_navigation_use_address: z.stringbool().exactOptional(),
        feature_show_tutorial: z.stringbool().exactOptional(),
        feature_show_unassigned_to_workers: z.stringbool().exactOptional(),
        feature_task_accept: z.stringbool().exactOptional(),
        feature_task_created_sound: z.stringbool().exactOptional(),
        feature_task_reject: z.stringbool().exactOptional(),
        feature_tracker_reviews_allowed: z.stringbool().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        language: LanguageEnumSchema.exactOptional(),
        managers: z.url().meta({ readOnly: true }).exactOptional(),
        name: z.string().max(100).exactOptional(),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        optimization_objective: ObjectiveEnumSchema.meta({
          description: 'Specify the default objective for your optimizationions',
        }).exactOptional(),
        optimize_after_create: z.stringbool().exactOptional(),
        owner: z.url().meta({ readOnly: true }).exactOptional(),
        reference_autogenerate: z.stringbool().exactOptional(),
        reference_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .exactOptional(),
        reference_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .exactOptional(),
        reference_prefix: z.string().max(50).exactOptional(),
        registry_code: z.string().max(20).exactOptional(),
        review_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        route_end_address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        route_start_address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true })
          .exactOptional(),
        state: AccountStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        stripe_customer_id: z.string().meta({ readOnly: true }).exactOptional(),
        stripe_payment_method_id: z
          .string()
          .meta({
            description: 'Reflects current default payment method. For reference only. ',
            readOnly: true,
          })
          .exactOptional(),
        task_duration: z.object({}).exactOptional(),
        task_expiry_duration_from_complete_after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
          )
          .exactOptional(),
        task_expiry_duration_from_complete_before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
          )
          .exactOptional(),
        task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
        time_format: TimeFormatEnumSchema.exactOptional(),
        timezone: TimezoneEnumSchema.exactOptional(),
        type: z.union([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vatin: z.string().max(20).exactOptional(),
        website: z.string().max(200).exactOptional(),
        workers: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/braintree_customer/',
    describeRoute({
      operationId: 'accounts_braintree_customer_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/change_owner/',
    describeRoute({
      operationId: 'accounts_change_owner_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountOwnerChangeSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountOwnerChangeSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountOwnerChangeSchema),
    validator('form', AccountOwnerChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/managers/',
    describeRoute({
      operationId: 'accounts_managers_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountUserSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountUserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/managers/',
    describeRoute({
      operationId: 'accounts_managers_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountUserSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountUserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountUserSchema),
    validator(
      'form',
      z.object({
        display_name: z.string().meta({ readOnly: true }),
        email: z.email(),
        first_name: z.string().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_on_duty: z.stringbool().meta({ readOnly: true }),
        last_name: z.string().meta({ readOnly: true }),
        phone: z.string().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id/managers/',
    describeRoute({
      operationId: 'accounts_managers_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_attach_payment_method/',
    describeRoute({
      description:
        "Action to (re)set the account stripe customer and payment method to new values.\nBy default the attached method will also be set as default.\nIf this is not desired, you can send\n\n    'set_default': False",
      operationId: 'accounts_stripe_attach_payment_method_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodAttachSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodAttachSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountStripePaymentMethodAttachSchema),
    validator(
      'form',
      z.object({
        set_default: z.stringbool().default(true).exactOptional(),
        stripe_customer_id: z.string().max(255).exactOptional(),
        stripe_payment_method_id: z
          .string()
          .max(255)
          .meta({ description: 'Reflects current default payment method. For reference only. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_create_setup_intent/',
    describeRoute({
      description: 'Action to start a new setup intent.',
      operationId: 'accounts_stripe_create_setup_intent_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentCreateSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentCreateSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountStripeSetupIntentCreateSchema),
    validator('form', AccountStripeSetupIntentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/stripe_create_setup_intent/',
    describeRoute({
      description: 'Action to start a new setup intent.',
      operationId: 'accounts_stripe_create_setup_intent_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentCreateSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentCreateSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountStripeSetupIntentCreateSchema),
    validator('form', AccountStripeSetupIntentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_detach_payment_method/',
    describeRoute({
      description:
        'Detached payment method from the customer.\nThe payment method itself will remain somewhere in stripe, but as its no longer linked to the customer,\nit might as well be deleted for us',
      operationId: 'accounts_stripe_detach_payment_method_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodDetachSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodDetachSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountStripePaymentMethodDetachSchema),
    validator('form', AccountStripePaymentMethodDetachSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_payment_method/',
    describeRoute({
      description:
        'Fetch a single payment method from stripe.\nThis will also return non-attached payment methods (from setup intents for example)',
      operationId: 'accounts_stripe_get_payment_method_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodGetSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodGetSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_setup_attempt/',
    describeRoute({
      description: 'Fetch a single setup intent',
      operationId: 'accounts_stripe_get_setup_attempt_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripeSetupAttemptGetSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripeSetupAttemptGetSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_setup_intent/',
    describeRoute({
      description: 'Fetch a single setup intent',
      operationId: 'accounts_stripe_get_setup_intent_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentGetSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentGetSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_payment_methods/',
    describeRoute({
      description:
        'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
      operationId: 'accounts_stripe_payment_methods_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodsSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodsSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_set_default_payment_method/',
    describeRoute({
      description: 'Action to set a payment method to default.',
      operationId: 'accounts_stripe_set_default_payment_method_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodSetDefaultSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripePaymentMethodSetDefaultSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountStripePaymentMethodSetDefaultSchema),
    validator('form', AccountStripePaymentMethodSetDefaultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_setup_intents/',
    describeRoute({
      description: 'Fetch existing setup intents',
      operationId: 'accounts_stripe_setup_intents_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentsGetSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(AccountStripeSetupIntentsGetSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/workers/',
    describeRoute({
      operationId: 'accounts_workers_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountUserSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountUserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/workers/',
    describeRoute({
      operationId: 'accounts_workers_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountUserSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AccountUserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', AccountUserSchema),
    validator(
      'form',
      z.object({
        display_name: z.string().meta({ readOnly: true }),
        email: z.email(),
        first_name: z.string().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_on_duty: z.stringbool().meta({ readOnly: true }),
        last_name: z.string().meta({ readOnly: true }),
        phone: z.string().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id/workers/',
    describeRoute({
      operationId: 'accounts_workers_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
