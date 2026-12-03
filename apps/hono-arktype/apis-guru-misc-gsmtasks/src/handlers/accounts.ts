import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountBillingMethodEnumSchema,
  AccountOwnerChangeSchema,
  AccountStateEnumSchema,
  AccountStripePaymentMethodAttachSchema,
  AccountStripePaymentMethodDetachSchema,
  AccountStripePaymentMethodSetDefaultSchema,
  AccountStripeSetupIntentCreateSchema,
  AccountUserSchema,
  BlankEnumSchema,
  CountryCodeEnumSchema,
  DateFormatEnumSchema,
  DistanceUnitsEnumSchema,
  FeatureAddressAutosuggestProviderEnumSchema,
  LanguageEnumSchema,
  LocationTypeEnumSchema,
  ObjectiveEnumSchema,
  PatchedAccountSchema,
  TaskExpiryStateEnumSchema,
  TimeFormatEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/',
    sValidator(
      'query',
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
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xlsx'",
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountSchema),
    sValidator(
      'form',
      type({
        'address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
          ).or('null'),
        ),
        'assignee_proximity_radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647'),
        'auto_assign_max_distance?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('How far can a task be auto assigned to a worker in meters?'),
        ),
        'auto_assign_max_tasks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('How many tasks can be auto assigned to a worker?'),
        ),
        'auto_assign_optimize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Check the optimizer results before assignment?'),
        'auto_assign_orders?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'auto_assign_rotate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({}))
            .or('null')
            .describe(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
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
        dashboard_worker_limit: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date_format?': DateFormatEnumSchema,
        'distance_units?': DistanceUnitsEnumSchema,
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
        'feature_app_task_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        feature_change_task_account: type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_document_signing?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow choosing documents to sign.'),
        feature_geocoding_country_code: CountryCodeEnumSchema.describe(
          'Limit geocoding to the selected country.',
        ),
        'feature_navigation_app_selection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_navigation_use_address?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_show_tutorial?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_show_unassigned_to_workers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_task_accept?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_task_created_sound?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_task_reject?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_tracker_reviews_allowed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        id: 'string.uuid',
        'language?': LanguageEnumSchema,
        managers: 'string.url',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string.email').narrow(
              (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
            ),
          ).array(),
        ),
        'optimization_objective?': ObjectiveEnumSchema.describe(
          'Specify the default objective for your optimizationions',
        ),
        'optimize_after_create?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        owner: 'string.url',
        'reference_autogenerate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'reference_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_prefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'review_emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string.email').narrow(
              (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
            ),
          ).array(),
        ),
        'route_end_address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
          ).or('null'),
        ),
        'route_start_address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
          ).or('null'),
        ),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        state: AccountStateEnumSchema,
        stripe_customer_id: 'string',
        stripe_payment_method_id: type('string').describe(
          'Reflects current default payment method. For reference only. ',
        ),
        'task_duration?': type({}),
        'task_expiry_duration_from_complete_after?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({})).or('null').describe('HH:mm:ss'),
        ),
        'task_expiry_duration_from_complete_before?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({})).or('null').describe('HH:mm:ss'),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', PatchedAccountSchema),
    sValidator(
      'form',
      type({
        'address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
          ).or('null'),
        ),
        'assignee_proximity_radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647'),
        'auto_assign_max_distance?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('How far can a task be auto assigned to a worker in meters?'),
        ),
        'auto_assign_max_tasks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('How many tasks can be auto assigned to a worker?'),
        ),
        'auto_assign_optimize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Check the optimizer results before assignment?'),
        'auto_assign_orders?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'auto_assign_rotate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({}))
            .or('null')
            .describe(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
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
        'dashboard_worker_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date_format?': DateFormatEnumSchema,
        'distance_units?': DistanceUnitsEnumSchema,
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
        'feature_app_task_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_change_task_account?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_document_signing?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow choosing documents to sign.'),
        'feature_geocoding_country_code?': CountryCodeEnumSchema.describe(
          'Limit geocoding to the selected country.',
        ),
        'feature_navigation_app_selection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_navigation_use_address?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_show_tutorial?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_show_unassigned_to_workers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_task_accept?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_task_created_sound?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_task_reject?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feature_tracker_reviews_allowed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'id?': 'string.uuid',
        'language?': LanguageEnumSchema,
        'managers?': 'string.url',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string.email').narrow(
              (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
            ),
          ).array(),
        ),
        'optimization_objective?': ObjectiveEnumSchema.describe(
          'Specify the default objective for your optimizationions',
        ),
        'optimize_after_create?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'owner?': 'string.url',
        'reference_autogenerate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'reference_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_prefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'review_emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string.email').narrow(
              (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
            ),
          ).array(),
        ),
        'route_end_address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
          ).or('null'),
        ),
        'route_start_address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
          ).or('null'),
        ),
        'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
        'state?': AccountStateEnumSchema,
        'stripe_customer_id?': 'string',
        'stripe_payment_method_id?': type('string').describe(
          'Reflects current default payment method. For reference only. ',
        ),
        'task_duration?': type({}),
        'task_expiry_duration_from_complete_after?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({})).or('null').describe('HH:mm:ss'),
        ),
        'task_expiry_duration_from_complete_before?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({})).or('null').describe('HH:mm:ss'),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/braintree_customer/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/change_owner/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountOwnerChangeSchema),
    sValidator('form', AccountOwnerChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/managers/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/managers/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountUserSchema),
    sValidator(
      'form',
      type({
        display_name: 'string',
        email: 'string.email',
        first_name: 'string',
        id: 'string.uuid',
        is_on_duty: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        last_name: 'string',
        phone: 'string',
        url: 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id/managers/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_attach_payment_method/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountStripePaymentMethodAttachSchema),
    sValidator(
      'form',
      type({
        'set_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stripe_customer_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_create_setup_intent/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountStripeSetupIntentCreateSchema),
    sValidator('form', AccountStripeSetupIntentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/stripe_create_setup_intent/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountStripeSetupIntentCreateSchema),
    sValidator('form', AccountStripeSetupIntentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_detach_payment_method/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountStripePaymentMethodDetachSchema),
    sValidator('form', AccountStripePaymentMethodDetachSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_payment_method/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_setup_attempt/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_setup_intent/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_payment_methods/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_set_default_payment_method/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountStripePaymentMethodSetDefaultSchema),
    sValidator('form', AccountStripePaymentMethodSetDefaultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_setup_intents/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/workers/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/workers/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', AccountUserSchema),
    sValidator(
      'form',
      type({
        display_name: 'string',
        email: 'string.email',
        first_name: 'string',
        id: 'string.uuid',
        is_on_duty: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        last_name: 'string',
        phone: 'string',
        url: 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id/workers/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
