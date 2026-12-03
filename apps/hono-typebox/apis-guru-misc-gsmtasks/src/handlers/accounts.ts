import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        cursor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        updated_at__date: Type.Optional(Type.String({ format: 'date' })),
        updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        updated_at__gt: Type.Optional(Type.String()),
        updated_at__gt_or_isnull: Type.Optional(Type.String()),
        updated_at__gte: Type.Optional(Type.String()),
        updated_at__gte_or_isnull: Type.Optional(Type.String()),
        updated_at__lt: Type.Optional(Type.String()),
        updated_at__lt_or_isnull: Type.Optional(Type.String()),
        updated_at__lte: Type.Optional(Type.String()),
        updated_at__lte_or_isnull: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountSchema),
    tbValidator(
      'form',
      Type.Object({
        address: Type.Optional(
          Type.Union([
            Type.Object({
              apartment_number: Type.Optional(
                Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
              ),
              city: Type.Optional(Type.String({ maxLength: 100 })),
              country: Type.Optional(Type.String({ maxLength: 100 })),
              country_code: Type.Optional(Type.String({ maxLength: 2 })),
              formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
              geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
              geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
              google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
              house_number: Type.Optional(Type.String({ maxLength: 100 })),
              location: Type.Optional(
                Type.Union([
                  Type.Object({
                    coordinates: Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { minItems: 2, maxItems: 2 },
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                  Type.Null(),
                ]),
              ),
              point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
              postal_code: Type.Optional(Type.String({ maxLength: 100 })),
              raw_address: Type.Optional(Type.String({ maxLength: 250 })),
              state: Type.Optional(Type.String({ maxLength: 100 })),
              street: Type.Optional(Type.String({ maxLength: 200 })),
            }),
            Type.Null(),
          ]),
        ),
        assignee_proximity_radius: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        auto_assign_max_distance: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        auto_assign_max_tasks: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        auto_assign_optimize: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_assign_orders: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_assign_rotate: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
              },
            ),
            Type.Null(),
          ]),
        ),
        auto_assign_time_before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        billing_address: Type.Optional(Type.String({ maxLength: 200 })),
        billing_company: Type.Optional(Type.String({ maxLength: 100 })),
        billing_country: Type.Optional(Type.String({ maxLength: 100 })),
        billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
        billing_method: AccountBillingMethodEnumSchema,
        billing_name: Type.Optional(Type.String({ maxLength: 100 })),
        billing_phone: Type.Optional(Type.String({ maxLength: 20 })),
        billing_vatin: Type.Optional(Type.String({ maxLength: 20 })),
        calendar_task_template: Type.String({ readOnly: true }),
        country_code: Type.Optional(Type.Union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: Type.String({ format: 'uri', readOnly: true }),
        dashboard_task_template: Type.String({ readOnly: true }),
        dashboard_worker_limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        date_format: Type.Optional(DateFormatEnumSchema),
        distance_units: Type.Optional(DistanceUnitsEnumSchema),
        email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
        feature_address_autosuggest_provider: Type.Optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_change_task_account: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        feature_document_signing: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_geocoding_country_code: CountryCodeEnumSchema,
        feature_navigation_app_selection: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_navigation_use_address: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_show_tutorial: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_show_unassigned_to_workers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_task_accept: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_task_created_sound: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_task_reject: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_tracker_reviews_allowed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.String({ format: 'uuid', readOnly: true }),
        language: Type.Optional(LanguageEnumSchema),
        managers: Type.String({ format: 'uri', readOnly: true }),
        name: Type.String({ maxLength: 100 }),
        notification_emails: Type.Optional(
          Type.Array(Type.String({ format: 'email', maxLength: 254 })),
        ),
        optimization_objective: Type.Optional(ObjectiveEnumSchema),
        optimize_after_create: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        owner: Type.String({ format: 'uri', readOnly: true }),
        reference_autogenerate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reference_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference_offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference_prefix: Type.Optional(Type.String({ maxLength: 50 })),
        registry_code: Type.Optional(Type.String({ maxLength: 20 })),
        review_emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
        route_end_address: Type.Optional(
          Type.Union([
            Type.Object({
              apartment_number: Type.Optional(
                Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
              ),
              city: Type.Optional(Type.String({ maxLength: 100 })),
              country: Type.Optional(Type.String({ maxLength: 100 })),
              country_code: Type.Optional(Type.String({ maxLength: 2 })),
              formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
              geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
              geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
              google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
              house_number: Type.Optional(Type.String({ maxLength: 100 })),
              location: Type.Optional(
                Type.Union([
                  Type.Object({
                    coordinates: Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { minItems: 2, maxItems: 2 },
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                  Type.Null(),
                ]),
              ),
              point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
              postal_code: Type.Optional(Type.String({ maxLength: 100 })),
              raw_address: Type.Optional(Type.String({ maxLength: 250 })),
              state: Type.Optional(Type.String({ maxLength: 100 })),
              street: Type.Optional(Type.String({ maxLength: 200 })),
            }),
            Type.Null(),
          ]),
        ),
        route_start_address: Type.Optional(
          Type.Union([
            Type.Object({
              apartment_number: Type.Optional(
                Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
              ),
              city: Type.Optional(Type.String({ maxLength: 100 })),
              country: Type.Optional(Type.String({ maxLength: 100 })),
              country_code: Type.Optional(Type.String({ maxLength: 2 })),
              formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
              geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
              geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
              google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
              house_number: Type.Optional(Type.String({ maxLength: 100 })),
              location: Type.Optional(
                Type.Union([
                  Type.Object({
                    coordinates: Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { minItems: 2, maxItems: 2 },
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                  Type.Null(),
                ]),
              ),
              point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
              postal_code: Type.Optional(Type.String({ maxLength: 100 })),
              raw_address: Type.Optional(Type.String({ maxLength: 250 })),
              state: Type.Optional(Type.String({ maxLength: 100 })),
              street: Type.Optional(Type.String({ maxLength: 200 })),
            }),
            Type.Null(),
          ]),
        ),
        slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
        state: AccountStateEnumSchema,
        stripe_customer_id: Type.String({ readOnly: true }),
        stripe_payment_method_id: Type.String({
          description: 'Reflects current default payment method. For reference only. ',
          readOnly: true,
        }),
        task_duration: Type.Optional(Type.Object({})),
        task_expiry_duration_from_complete_after: Type.Optional(
          Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
        ),
        task_expiry_duration_from_complete_before: Type.Optional(
          Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
        ),
        task_expiry_state: Type.Optional(TaskExpiryStateEnumSchema),
        time_format: Type.Optional(TimeFormatEnumSchema),
        timezone: Type.Optional(TimezoneEnumSchema),
        type: Type.Optional(Type.Union([Type21dEnumSchema, BlankEnumSchema])),
        url: Type.String({ format: 'uri', readOnly: true }),
        vatin: Type.Optional(Type.String({ maxLength: 20 })),
        website: Type.Optional(Type.String({ maxLength: 200 })),
        workers: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedAccountSchema),
    tbValidator(
      'form',
      Type.Object({
        address: Type.Optional(
          Type.Union([
            Type.Object({
              apartment_number: Type.Optional(
                Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
              ),
              city: Type.Optional(Type.String({ maxLength: 100 })),
              country: Type.Optional(Type.String({ maxLength: 100 })),
              country_code: Type.Optional(Type.String({ maxLength: 2 })),
              formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
              geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
              geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
              google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
              house_number: Type.Optional(Type.String({ maxLength: 100 })),
              location: Type.Optional(
                Type.Union([
                  Type.Object({
                    coordinates: Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { minItems: 2, maxItems: 2 },
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                  Type.Null(),
                ]),
              ),
              point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
              postal_code: Type.Optional(Type.String({ maxLength: 100 })),
              raw_address: Type.Optional(Type.String({ maxLength: 250 })),
              state: Type.Optional(Type.String({ maxLength: 100 })),
              street: Type.Optional(Type.String({ maxLength: 200 })),
            }),
            Type.Null(),
          ]),
        ),
        assignee_proximity_radius: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        auto_assign_max_distance: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        auto_assign_max_tasks: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        auto_assign_optimize: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_assign_orders: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_assign_rotate: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
              },
            ),
            Type.Null(),
          ]),
        ),
        auto_assign_time_before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        billing_address: Type.Optional(Type.String({ maxLength: 200 })),
        billing_company: Type.Optional(Type.String({ maxLength: 100 })),
        billing_country: Type.Optional(Type.String({ maxLength: 100 })),
        billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
        billing_method: Type.Optional(AccountBillingMethodEnumSchema),
        billing_name: Type.Optional(Type.String({ maxLength: 100 })),
        billing_phone: Type.Optional(Type.String({ maxLength: 20 })),
        billing_vatin: Type.Optional(Type.String({ maxLength: 20 })),
        calendar_task_template: Type.Optional(Type.String({ readOnly: true })),
        country_code: Type.Optional(Type.Union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        dashboard_task_template: Type.Optional(Type.String({ readOnly: true })),
        dashboard_worker_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        date_format: Type.Optional(DateFormatEnumSchema),
        distance_units: Type.Optional(DistanceUnitsEnumSchema),
        email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
        feature_address_autosuggest_provider: Type.Optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_change_task_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_document_signing: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_geocoding_country_code: Type.Optional(CountryCodeEnumSchema),
        feature_navigation_app_selection: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_navigation_use_address: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_show_tutorial: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_show_unassigned_to_workers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_task_accept: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_task_created_sound: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_task_reject: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature_tracker_reviews_allowed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
        language: Type.Optional(LanguageEnumSchema),
        managers: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        name: Type.Optional(Type.String({ maxLength: 100 })),
        notification_emails: Type.Optional(
          Type.Array(Type.String({ format: 'email', maxLength: 254 })),
        ),
        optimization_objective: Type.Optional(ObjectiveEnumSchema),
        optimize_after_create: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        owner: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        reference_autogenerate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reference_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference_offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference_prefix: Type.Optional(Type.String({ maxLength: 50 })),
        registry_code: Type.Optional(Type.String({ maxLength: 20 })),
        review_emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
        route_end_address: Type.Optional(
          Type.Union([
            Type.Object({
              apartment_number: Type.Optional(
                Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
              ),
              city: Type.Optional(Type.String({ maxLength: 100 })),
              country: Type.Optional(Type.String({ maxLength: 100 })),
              country_code: Type.Optional(Type.String({ maxLength: 2 })),
              formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
              geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
              geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
              google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
              house_number: Type.Optional(Type.String({ maxLength: 100 })),
              location: Type.Optional(
                Type.Union([
                  Type.Object({
                    coordinates: Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { minItems: 2, maxItems: 2 },
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                  Type.Null(),
                ]),
              ),
              point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
              postal_code: Type.Optional(Type.String({ maxLength: 100 })),
              raw_address: Type.Optional(Type.String({ maxLength: 250 })),
              state: Type.Optional(Type.String({ maxLength: 100 })),
              street: Type.Optional(Type.String({ maxLength: 200 })),
            }),
            Type.Null(),
          ]),
        ),
        route_start_address: Type.Optional(
          Type.Union([
            Type.Object({
              apartment_number: Type.Optional(
                Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
              ),
              city: Type.Optional(Type.String({ maxLength: 100 })),
              country: Type.Optional(Type.String({ maxLength: 100 })),
              country_code: Type.Optional(Type.String({ maxLength: 2 })),
              formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
              geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
              geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
              google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
              house_number: Type.Optional(Type.String({ maxLength: 100 })),
              location: Type.Optional(
                Type.Union([
                  Type.Object({
                    coordinates: Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { minItems: 2, maxItems: 2 },
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                  Type.Null(),
                ]),
              ),
              point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
              postal_code: Type.Optional(Type.String({ maxLength: 100 })),
              raw_address: Type.Optional(Type.String({ maxLength: 250 })),
              state: Type.Optional(Type.String({ maxLength: 100 })),
              street: Type.Optional(Type.String({ maxLength: 200 })),
            }),
            Type.Null(),
          ]),
        ),
        slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
        state: Type.Optional(AccountStateEnumSchema),
        stripe_customer_id: Type.Optional(Type.String({ readOnly: true })),
        stripe_payment_method_id: Type.Optional(
          Type.String({
            description: 'Reflects current default payment method. For reference only. ',
            readOnly: true,
          }),
        ),
        task_duration: Type.Optional(Type.Object({})),
        task_expiry_duration_from_complete_after: Type.Optional(
          Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
        ),
        task_expiry_duration_from_complete_before: Type.Optional(
          Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
        ),
        task_expiry_state: Type.Optional(TaskExpiryStateEnumSchema),
        time_format: Type.Optional(TimeFormatEnumSchema),
        timezone: Type.Optional(TimezoneEnumSchema),
        type: Type.Optional(Type.Union([Type21dEnumSchema, BlankEnumSchema])),
        url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        vatin: Type.Optional(Type.String({ maxLength: 20 })),
        website: Type.Optional(Type.String({ maxLength: 200 })),
        workers: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/braintree_customer/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/change_owner/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountOwnerChangeSchema),
    tbValidator('form', AccountOwnerChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/managers/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/managers/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountUserSchema),
    tbValidator(
      'form',
      Type.Object({
        display_name: Type.String({ readOnly: true }),
        email: Type.String({ format: 'email' }),
        first_name: Type.String({ readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        is_on_duty: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        last_name: Type.String({ readOnly: true }),
        phone: Type.String({ readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id/managers/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_attach_payment_method/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountStripePaymentMethodAttachSchema),
    tbValidator(
      'form',
      Type.Object({
        set_default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        stripe_customer_id: Type.Optional(Type.String({ maxLength: 255 })),
        stripe_payment_method_id: Type.String({
          maxLength: 255,
          description: 'Reflects current default payment method. For reference only. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_create_setup_intent/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountStripeSetupIntentCreateSchema),
    tbValidator('form', AccountStripeSetupIntentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/stripe_create_setup_intent/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountStripeSetupIntentCreateSchema),
    tbValidator('form', AccountStripeSetupIntentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_detach_payment_method/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountStripePaymentMethodDetachSchema),
    tbValidator('form', AccountStripePaymentMethodDetachSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_payment_method/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_setup_attempt/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_get_setup_intent/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_payment_methods/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/stripe_set_default_payment_method/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountStripePaymentMethodSetDefaultSchema),
    tbValidator('form', AccountStripePaymentMethodSetDefaultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/stripe_setup_intents/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/workers/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/workers/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', AccountUserSchema),
    tbValidator(
      'form',
      Type.Object({
        display_name: Type.String({ readOnly: true }),
        email: Type.String({ format: 'email' }),
        first_name: Type.String({ readOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        is_on_duty: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        last_name: Type.String({ readOnly: true }),
        phone: Type.String({ readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id/workers/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
