import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          format: v.picklist(['json', 'xlsx']),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', AccountSchema),
    validator(
      'form',
      v.object({
        address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.object({
                apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                geocode_failed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                geocoded_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                location: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.object({
                        coordinates: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                          v.length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      }),
                    ),
                  ),
                ),
                point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
              }),
            ),
          ),
        ),
        assignee_proximity_radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
        ),
        auto_assign_max_distance: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('How far can a task be auto assigned to a worker in meters?'),
          ),
        ),
        auto_assign_max_tasks: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('How many tasks can be auto assigned to a worker?'),
          ),
        ),
        auto_assign_optimize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Check the optimizer results before assignment?'),
          ),
        ),
        auto_assign_orders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        auto_assign_rotate: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
          ),
        ),
        auto_assign_time_before: v.optional(v.nullable(v.string())),
        billing_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        billing_company: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        billing_method: v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        billing_name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        billing_vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        calendar_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
        country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        dashboard_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
        dashboard_worker_limit: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ readOnly: true }),
        ),
        date_format: v.optional(DateFormatEnumSchema),
        distance_units: v.optional(DistanceUnitsEnumSchema),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        feature_address_autosuggest_provider: v.optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_change_task_account: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ readOnly: true }),
        ),
        feature_document_signing: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow choosing documents to sign.'),
          ),
        ),
        feature_geocoding_country_code: v.pipe(
          CountryCodeEnumSchema,
          v.description('Limit geocoding to the selected country.'),
          v.metadata({ readOnly: true }),
        ),
        feature_navigation_app_selection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_navigation_use_address: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_show_tutorial: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_show_unassigned_to_workers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_task_accept: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_task_created_sound: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_task_reject: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        feature_tracker_reviews_allowed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        language: v.optional(LanguageEnumSchema),
        managers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
          ),
        ),
        optimization_objective: v.optional(
          v.pipe(
            ObjectiveEnumSchema,
            v.description('Specify the default objective for your optimizationions'),
          ),
        ),
        optimize_after_create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owner: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        reference_autogenerate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reference_length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        reference_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        reference_prefix: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        review_emails: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
          ),
        ),
        route_end_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.object({
                apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                geocode_failed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                geocoded_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                location: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.object({
                        coordinates: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                          v.length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      }),
                    ),
                  ),
                ),
                point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
              }),
            ),
          ),
        ),
        route_start_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.object({
                apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                geocode_failed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                geocoded_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                location: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.object({
                        coordinates: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                          v.length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      }),
                    ),
                  ),
                ),
                point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
              }),
            ),
          ),
        ),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true })),
        stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        stripe_payment_method_id: v.pipe(
          v.string(),
          v.description('Reflects current default payment method. For reference only. '),
          v.metadata({ readOnly: true }),
        ),
        task_duration: v.optional(v.object({})),
        task_expiry_duration_from_complete_after: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description('HH:mm:ss'),
          ),
        ),
        task_expiry_duration_from_complete_before: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description('HH:mm:ss'),
          ),
        ),
        task_expiry_state: v.optional(TaskExpiryStateEnumSchema),
        time_format: v.optional(TimeFormatEnumSchema),
        timezone: v.optional(TimezoneEnumSchema),
        type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        workers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', PatchedAccountSchema),
    validator(
      'form',
      v.partial(
        v.object({
          address: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.object({
                apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                geocode_failed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                geocoded_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                location: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.object({
                        coordinates: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                          v.length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      }),
                    ),
                  ),
                ),
                point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
              }),
            ),
          ),
          assignee_proximity_radius: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          auto_assign_max_distance: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('How far can a task be auto assigned to a worker in meters?'),
          ),
          auto_assign_max_tasks: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('How many tasks can be auto assigned to a worker?'),
          ),
          auto_assign_optimize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Check the optimizer results before assignment?'),
          ),
          auto_assign_orders: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          auto_assign_rotate: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
          ),
          auto_assign_time_before: v.nullable(v.string()),
          billing_address: v.pipe(v.string(), v.maxCodePoints(200)),
          billing_company: v.pipe(v.string(), v.maxCodePoints(100)),
          billing_country: v.pipe(v.string(), v.maxCodePoints(100)),
          billing_email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
          billing_method: v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
          billing_name: v.pipe(v.string(), v.maxCodePoints(100)),
          billing_phone: v.pipe(v.string(), v.maxCodePoints(20)),
          billing_vatin: v.pipe(v.string(), v.maxCodePoints(20)),
          calendar_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
          country_code: v.union([CountryCodeEnumSchema, BlankEnumSchema]),
          custom_integration_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ readOnly: true }),
          ),
          dashboard_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
          dashboard_worker_limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ readOnly: true }),
          ),
          date_format: DateFormatEnumSchema,
          distance_units: DistanceUnitsEnumSchema,
          email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
          feature_address_autosuggest_provider: FeatureAddressAutosuggestProviderEnumSchema,
          feature_app_task_search: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_change_task_account: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ readOnly: true }),
          ),
          feature_document_signing: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow choosing documents to sign.'),
          ),
          feature_geocoding_country_code: v.pipe(
            CountryCodeEnumSchema,
            v.description('Limit geocoding to the selected country.'),
            v.metadata({ readOnly: true }),
          ),
          feature_navigation_app_selection: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_navigation_use_address: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_show_tutorial: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_show_unassigned_to_workers: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_task_accept: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_task_created_sound: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_task_reject: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          feature_tracker_reviews_allowed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          language: LanguageEnumSchema,
          managers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
          name: v.pipe(v.string(), v.maxCodePoints(100)),
          notification_emails: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
          ),
          optimization_objective: v.pipe(
            ObjectiveEnumSchema,
            v.description('Specify the default objective for your optimizationions'),
          ),
          optimize_after_create: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          owner: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
          reference_autogenerate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          reference_length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          reference_offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          reference_prefix: v.pipe(v.string(), v.maxCodePoints(50)),
          registry_code: v.pipe(v.string(), v.maxCodePoints(20)),
          review_emails: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
          ),
          route_end_address: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.object({
                apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                geocode_failed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                geocoded_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                location: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.object({
                        coordinates: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                          v.length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      }),
                    ),
                  ),
                ),
                point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
              }),
            ),
          ),
          route_start_address: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.object({
                apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                geocode_failed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                geocoded_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                location: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.object({
                        coordinates: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                          v.length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      }),
                    ),
                  ),
                ),
                point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
              }),
            ),
          ),
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
            v.metadata({ readOnly: true }),
          ),
          state: v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true })),
          stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
          stripe_payment_method_id: v.pipe(
            v.string(),
            v.description('Reflects current default payment method. For reference only. '),
            v.metadata({ readOnly: true }),
          ),
          task_duration: v.object({}),
          task_expiry_duration_from_complete_after: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description('HH:mm:ss'),
          ),
          task_expiry_duration_from_complete_before: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description('HH:mm:ss'),
          ),
          task_expiry_state: TaskExpiryStateEnumSchema,
          time_format: TimeFormatEnumSchema,
          timezone: TimezoneEnumSchema,
          type: v.union([Type21dEnumSchema, BlankEnumSchema]),
          url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
          vatin: v.pipe(v.string(), v.maxCodePoints(20)),
          website: v.pipe(v.string(), v.maxCodePoints(200)),
          workers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', AccountUserSchema),
    validator(
      'form',
      v.object({
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_on_duty: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', AccountStripePaymentMethodAttachSchema),
    validator(
      'form',
      v.object({
        set_default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        stripe_customer_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', AccountUserSchema),
    validator(
      'form',
      v.object({
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_on_duty: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    (c) => { throw new Error('Not implemented') },
  )
