import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContactAddressSchema,
  LocationTypeEnumSchema,
  PaginatedContactAddressListSchema,
  PatchedContactAddressSchema,
} from '../components'

export const contactAddressesHandler = new Hono()
  .get(
    '/contact_addresses/',
    describeRoute({
      operationId: 'contact_addresses_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedContactAddressListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedContactAddressListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          address__apartment_number: Schema.optionalKey(Schema.String),
          address__apartment_number__icontains: Schema.optionalKey(Schema.String),
          address__apartment_number__iexact: Schema.optionalKey(Schema.String),
          address__apartment_number__iregex: Schema.optionalKey(Schema.String),
          address__apartment_number__istartswith: Schema.optionalKey(Schema.String),
          address__apartment_number__search: Schema.optionalKey(Schema.String),
          address__city: Schema.optionalKey(Schema.String),
          address__city__icontains: Schema.optionalKey(Schema.String),
          address__city__iexact: Schema.optionalKey(Schema.String),
          address__city__iregex: Schema.optionalKey(Schema.String),
          address__city__istartswith: Schema.optionalKey(Schema.String),
          address__city__search: Schema.optionalKey(Schema.String),
          address__country: Schema.optionalKey(Schema.String),
          address__country__icontains: Schema.optionalKey(Schema.String),
          address__country__iexact: Schema.optionalKey(Schema.String),
          address__country__iregex: Schema.optionalKey(Schema.String),
          address__country__istartswith: Schema.optionalKey(Schema.String),
          address__country__search: Schema.optionalKey(Schema.String),
          address__country_code: Schema.optionalKey(Schema.String),
          address__country_code__icontains: Schema.optionalKey(Schema.String),
          address__country_code__iexact: Schema.optionalKey(Schema.String),
          address__country_code__iregex: Schema.optionalKey(Schema.String),
          address__country_code__istartswith: Schema.optionalKey(Schema.String),
          address__country_code__search: Schema.optionalKey(Schema.String),
          address__formatted_address: Schema.optionalKey(Schema.String),
          address__formatted_address__icontains: Schema.optionalKey(Schema.String),
          address__formatted_address__iexact: Schema.optionalKey(Schema.String),
          address__formatted_address__iregex: Schema.optionalKey(Schema.String),
          address__formatted_address__istartswith: Schema.optionalKey(Schema.String),
          address__formatted_address__search: Schema.optionalKey(Schema.String),
          address__postal_code: Schema.optionalKey(Schema.String),
          address__postal_code__icontains: Schema.optionalKey(Schema.String),
          address__postal_code__iexact: Schema.optionalKey(Schema.String),
          address__postal_code__iregex: Schema.optionalKey(Schema.String),
          address__postal_code__istartswith: Schema.optionalKey(Schema.String),
          address__postal_code__search: Schema.optionalKey(Schema.String),
          address__state: Schema.optionalKey(Schema.String),
          address__state__icontains: Schema.optionalKey(Schema.String),
          address__state__iexact: Schema.optionalKey(Schema.String),
          address__state__iregex: Schema.optionalKey(Schema.String),
          address__state__istartswith: Schema.optionalKey(Schema.String),
          address__state__search: Schema.optionalKey(Schema.String),
          address__street: Schema.optionalKey(Schema.String),
          address__street__icontains: Schema.optionalKey(Schema.String),
          address__street__iexact: Schema.optionalKey(Schema.String),
          address__street__iregex: Schema.optionalKey(Schema.String),
          address__street__istartswith: Schema.optionalKey(Schema.String),
          address__street__search: Schema.optionalKey(Schema.String),
          client: Schema.optionalKey(Schema.String),
          contact__company: Schema.optionalKey(Schema.String),
          contact__company__icontains: Schema.optionalKey(Schema.String),
          contact__company__iexact: Schema.optionalKey(Schema.String),
          contact__company__iregex: Schema.optionalKey(Schema.String),
          contact__company__istartswith: Schema.optionalKey(Schema.String),
          contact__company__search: Schema.optionalKey(Schema.String),
          contact__emails__contained_by: Schema.optionalKey(Schema.String),
          contact__emails__contains: Schema.optionalKey(Schema.String),
          contact__emails__icontains: Schema.optionalKey(Schema.String),
          contact__emails__iexact: Schema.optionalKey(Schema.String),
          contact__emails__iregex: Schema.optionalKey(Schema.String),
          contact__emails__isnull: Schema.optionalKey(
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
          contact__emails__istartswith: Schema.optionalKey(Schema.String),
          contact__emails__overlap: Schema.optionalKey(Schema.String),
          contact__emails__search: Schema.optionalKey(Schema.String),
          contact__name: Schema.optionalKey(Schema.String),
          contact__name__icontains: Schema.optionalKey(Schema.String),
          contact__name__iexact: Schema.optionalKey(Schema.String),
          contact__name__iregex: Schema.optionalKey(Schema.String),
          contact__name__istartswith: Schema.optionalKey(Schema.String),
          contact__name__search: Schema.optionalKey(Schema.String),
          contact__notes: Schema.optionalKey(Schema.String),
          contact__notes__icontains: Schema.optionalKey(Schema.String),
          contact__notes__iexact: Schema.optionalKey(Schema.String),
          contact__notes__iregex: Schema.optionalKey(Schema.String),
          contact__notes__istartswith: Schema.optionalKey(Schema.String),
          contact__notes__search: Schema.optionalKey(Schema.String),
          contact__phones__contained_by: Schema.optionalKey(Schema.String),
          contact__phones__contains: Schema.optionalKey(Schema.String),
          contact__phones__icontains: Schema.optionalKey(Schema.String),
          contact__phones__iexact: Schema.optionalKey(Schema.String),
          contact__phones__iregex: Schema.optionalKey(Schema.String),
          contact__phones__isnull: Schema.optionalKey(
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
          contact__phones__istartswith: Schema.optionalKey(Schema.String),
          contact__phones__overlap: Schema.optionalKey(Schema.String),
          contact__phones__search: Schema.optionalKey(Schema.String),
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
          is_orderer: Schema.optionalKey(Schema.String),
          is_receiver: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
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
          source: Schema.optionalKey(Schema.String),
          source__icontains: Schema.optionalKey(Schema.String),
          source__iexact: Schema.optionalKey(Schema.String),
          source__iregex: Schema.optionalKey(Schema.String),
          source__istartswith: Schema.optionalKey(Schema.String),
          source__search: Schema.optionalKey(Schema.String),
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
  .post(
    '/contact_addresses/',
    describeRoute({
      operationId: 'contact_addresses_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactAddressSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          address: Schema.Struct({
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
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          contact: Schema.Struct({
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
            emails: Schema.optionalKey(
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
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
            notes: Schema.optionalKey(Schema.String),
            phones: Schema.optionalKey(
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
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          is_orderer: Schema.optionalKey(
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
          is_receiver: Schema.optionalKey(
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
          source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact_addresses/:id/',
    describeRoute({
      operationId: 'contact_addresses_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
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
    '/contact_addresses/:id/',
    describeRoute({
      operationId: 'contact_addresses_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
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
    validator('json', Schema.toStandardSchemaV1(ContactAddressSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          address: Schema.Struct({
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
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          contact: Schema.Struct({
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
            emails: Schema.optionalKey(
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
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
            notes: Schema.optionalKey(Schema.String),
            phones: Schema.optionalKey(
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
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          is_orderer: Schema.optionalKey(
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
          is_receiver: Schema.optionalKey(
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
          source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contact_addresses/:id/',
    describeRoute({
      operationId: 'contact_addresses_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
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
    validator('json', Schema.toStandardSchemaV1(PatchedContactAddressSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          address: Schema.optionalKey(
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
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          contact: Schema.optionalKey(
            Schema.Struct({
              company: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              emails: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              notes: Schema.optionalKey(Schema.String),
              phones: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
          is_orderer: Schema.optionalKey(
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
          is_receiver: Schema.optionalKey(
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
          source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
