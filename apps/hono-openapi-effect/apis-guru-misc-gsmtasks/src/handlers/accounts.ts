import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAccountListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAccountListSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    apartment_number: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2, {
                          expected: 'a string of at most 2 characters',
                        }),
                      ),
                    ),
                    formatted_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    geocode_failed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    geocoded_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    google_place_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    house_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    location: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.Struct({
                              coordinates: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(2, 2)),
                                ),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                    ),
                    point_of_interest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    raw_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          ),
          assignee_proximity_radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          auto_assign_max_distance: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-2147483648),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ),
                ),
              ),
            ).annotate({
              description: 'How far can a task be auto assigned to a worker in meters?',
            }),
          ),
          auto_assign_max_tasks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-2147483648),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ),
                ),
              ),
            ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
          ),
          auto_assign_optimize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Check the optimizer results before assignment?' }),
          ),
          auto_assign_orders: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          auto_assign_rotate: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({
              description:
                'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            }),
          ),
          auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
          billing_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          billing_company: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_country: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          billing_method: AccountBillingMethodEnumSchema.annotate({ readOnly: true }),
          billing_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          billing_vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          calendar_task_template: Schema.String.annotate({ readOnly: true }),
          country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
          custom_integration_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ readOnly: true }),
          dashboard_task_template: Schema.String.annotate({ readOnly: true }),
          dashboard_worker_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ readOnly: true }),
          date_format: Schema.optionalKey(DateFormatEnumSchema),
          distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          feature_address_autosuggest_provider: Schema.optionalKey(
            FeatureAddressAutosuggestProviderEnumSchema,
          ),
          feature_app_task_search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_change_task_account: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ readOnly: true }),
          feature_document_signing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Allow choosing documents to sign.' }),
          ),
          feature_geocoding_country_code: CountryCodeEnumSchema.annotate({
            description: 'Limit geocoding to the selected country.',
            readOnly: true,
          }),
          feature_navigation_app_selection: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_navigation_use_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_show_tutorial: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_show_unassigned_to_workers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_task_accept: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_task_created_sound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_task_reject: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_tracker_reviews_allowed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          language: Schema.optionalKey(LanguageEnumSchema),
          managers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            { readOnly: true },
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          notification_emails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    Schema.makeFilter((input) => [...input].length <= 254, {
                      expected: 'a string of at most 254 characters',
                    }),
                  ),
                ),
              ),
            ),
          ),
          optimization_objective: Schema.optionalKey(
            ObjectiveEnumSchema.annotate({
              description: 'Specify the default objective for your optimizationions',
            }),
          ),
          optimize_after_create: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          reference_autogenerate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          reference_length: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          reference_offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          reference_prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          registry_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          review_emails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    Schema.makeFilter((input) => [...input].length <= 254, {
                      expected: 'a string of at most 254 characters',
                    }),
                  ),
                ),
              ),
            ),
          ),
          route_end_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    apartment_number: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2, {
                          expected: 'a string of at most 2 characters',
                        }),
                      ),
                    ),
                    formatted_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    geocode_failed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    geocoded_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    google_place_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    house_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    location: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.Struct({
                              coordinates: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(2, 2)),
                                ),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                    ),
                    point_of_interest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    raw_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          ),
          route_start_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    apartment_number: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2, {
                          expected: 'a string of at most 2 characters',
                        }),
                      ),
                    ),
                    formatted_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    geocode_failed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    geocoded_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    google_place_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    house_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    location: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.Struct({
                              coordinates: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(2, 2)),
                                ),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                    ),
                    point_of_interest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    raw_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          ),
          slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
            readOnly: true,
          }),
          state: AccountStateEnumSchema.annotate({ readOnly: true }),
          stripe_customer_id: Schema.String.annotate({ readOnly: true }),
          stripe_payment_method_id: Schema.String.annotate({
            description: 'Reflects current default payment method. For reference only. ',
            readOnly: true,
          }),
          task_duration: Schema.optionalKey(Schema.Struct({})),
          task_expiry_duration_from_complete_after: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_duration_from_complete_before: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
          time_format: Schema.optionalKey(TimeFormatEnumSchema),
          timezone: Schema.optionalKey(TimezoneEnumSchema),
          type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          website: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          workers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedAccountSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    apartment_number: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2, {
                          expected: 'a string of at most 2 characters',
                        }),
                      ),
                    ),
                    formatted_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    geocode_failed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    geocoded_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    google_place_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    house_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    location: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.Struct({
                              coordinates: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(2, 2)),
                                ),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                    ),
                    point_of_interest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    raw_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          ),
          assignee_proximity_radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          auto_assign_max_distance: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-2147483648),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ),
                ),
              ),
            ).annotate({
              description: 'How far can a task be auto assigned to a worker in meters?',
            }),
          ),
          auto_assign_max_tasks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-2147483648),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ),
                ),
              ),
            ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
          ),
          auto_assign_optimize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Check the optimizer results before assignment?' }),
          ),
          auto_assign_orders: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          auto_assign_rotate: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({
              description:
                'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            }),
          ),
          auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
          billing_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          billing_company: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_country: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          billing_method: Schema.optionalKey(
            AccountBillingMethodEnumSchema.annotate({ readOnly: true }),
          ),
          billing_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          billing_vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          calendar_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
          custom_integration_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          dashboard_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          dashboard_worker_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ readOnly: true }),
          ),
          date_format: Schema.optionalKey(DateFormatEnumSchema),
          distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          feature_address_autosuggest_provider: Schema.optionalKey(
            FeatureAddressAutosuggestProviderEnumSchema,
          ),
          feature_app_task_search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_change_task_account: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ readOnly: true }),
          ),
          feature_document_signing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Allow choosing documents to sign.' }),
          ),
          feature_geocoding_country_code: Schema.optionalKey(
            CountryCodeEnumSchema.annotate({
              description: 'Limit geocoding to the selected country.',
              readOnly: true,
            }),
          ),
          feature_navigation_app_selection: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_navigation_use_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_show_tutorial: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_show_unassigned_to_workers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_task_accept: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_task_created_sound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_task_reject: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          feature_tracker_reviews_allowed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
          language: Schema.optionalKey(LanguageEnumSchema),
          managers: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          notification_emails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    Schema.makeFilter((input) => [...input].length <= 254, {
                      expected: 'a string of at most 254 characters',
                    }),
                  ),
                ),
              ),
            ),
          ),
          optimization_objective: Schema.optionalKey(
            ObjectiveEnumSchema.annotate({
              description: 'Specify the default objective for your optimizationions',
            }),
          ),
          optimize_after_create: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owner: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          reference_autogenerate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          reference_length: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          reference_offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          reference_prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          registry_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          review_emails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    Schema.makeFilter((input) => [...input].length <= 254, {
                      expected: 'a string of at most 254 characters',
                    }),
                  ),
                ),
              ),
            ),
          ),
          route_end_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    apartment_number: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2, {
                          expected: 'a string of at most 2 characters',
                        }),
                      ),
                    ),
                    formatted_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    geocode_failed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    geocoded_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    google_place_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    house_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    location: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.Struct({
                              coordinates: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(2, 2)),
                                ),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                    ),
                    point_of_interest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    raw_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          ),
          route_start_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    apartment_number: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    country_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2, {
                          expected: 'a string of at most 2 characters',
                        }),
                      ),
                    ),
                    formatted_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    geocode_failed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    geocoded_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    google_place_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    house_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    location: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.Struct({
                              coordinates: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(2, 2)),
                                ),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                    ),
                    point_of_interest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    raw_address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          ),
          slug: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
          ),
          state: Schema.optionalKey(AccountStateEnumSchema.annotate({ readOnly: true })),
          stripe_customer_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          stripe_payment_method_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reflects current default payment method. For reference only. ',
              readOnly: true,
            }),
          ),
          task_duration: Schema.optionalKey(Schema.Struct({})),
          task_expiry_duration_from_complete_after: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_duration_from_complete_before: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
          time_format: Schema.optionalKey(TimeFormatEnumSchema),
          timezone: Schema.optionalKey(TimezoneEnumSchema),
          type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          website: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          workers: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountOwnerChangeSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountOwnerChangeSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountOwnerChangeSchema)),
    validator('form', Schema.toStandardSchemaV1(AccountOwnerChangeSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.String.annotate({ readOnly: true }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          first_name: Schema.String.annotate({ readOnly: true }),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          is_on_duty: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ readOnly: true }),
          last_name: Schema.String.annotate({ readOnly: true }),
          phone: Schema.String.annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodAttachSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodAttachSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountStripePaymentMethodAttachSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set_default: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          stripe_customer_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          stripe_payment_method_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
    validator('form', Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
    validator('form', Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
    validator('form', Schema.toStandardSchemaV1(AccountStripePaymentMethodDetachSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodGetSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupAttemptGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupAttemptGetSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentGetSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodsSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripePaymentMethodsSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema),
              ),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema),
              ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema)),
    validator('form', Schema.toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentsGetSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStripeSetupIntentsGetSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUserSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.String.annotate({ readOnly: true }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          first_name: Schema.String.annotate({ readOnly: true }),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          is_on_duty: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ readOnly: true }),
          last_name: Schema.String.annotate({ readOnly: true }),
          phone: Schema.String.annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
