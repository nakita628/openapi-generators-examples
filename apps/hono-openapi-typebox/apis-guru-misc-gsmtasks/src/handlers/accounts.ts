import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountsHandler = new Hono()
  .get(
    '/accounts/',
    describeRoute({
      operationId: 'accounts_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedAccountListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedAccountListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id/',
    describeRoute({
      operationId: 'accounts_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
          review_emails: Type.Optional(
            Type.Array(Type.String({ format: 'email', maxLength: 254 })),
          ),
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
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedAccountSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
          review_emails: Type.Optional(
            Type.Array(Type.String({ format: 'email', maxLength: 254 })),
          ),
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
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/change_owner/',
    describeRoute({
      operationId: 'accounts_change_owner_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountOwnerChangeSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountOwnerChangeSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountOwnerChangeSchema)),
    validator('form', toStandardSchemaV1(AccountOwnerChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/managers/',
    describeRoute({
      operationId: 'accounts_managers_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/managers/',
    describeRoute({
      operationId: 'accounts_managers_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodAttachSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodAttachSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountStripePaymentMethodAttachSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
    validator('form', toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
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
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
    validator('form', toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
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
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
    validator('form', toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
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
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodGetSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(AccountStripeSetupAttemptGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripeSetupAttemptGetSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentGetSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodsSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema)),
    validator('form', toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema)),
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
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentsGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountStripeSetupIntentsGetSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/workers/',
    describeRoute({
      operationId: 'accounts_workers_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:id/workers/',
    describeRoute({
      operationId: 'accounts_workers_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountUserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
