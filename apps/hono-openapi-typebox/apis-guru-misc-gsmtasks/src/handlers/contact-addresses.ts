import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContactAddressSchema,
  LocationTypeEnumSchema,
  NestedContactSchema,
  PaginatedContactAddressListSchema,
  PatchedContactAddressSchema,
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

export const contactAddressesHandler = new Hono()
  .get(
    '/contact_addresses/',
    describeRoute({
      operationId: 'contact_addresses_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedContactAddressListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedContactAddressListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          address__apartment_number: Type.Optional(Type.String()),
          address__apartment_number__icontains: Type.Optional(Type.String()),
          address__apartment_number__iexact: Type.Optional(Type.String()),
          address__apartment_number__iregex: Type.Optional(Type.String()),
          address__apartment_number__istartswith: Type.Optional(Type.String()),
          address__apartment_number__search: Type.Optional(Type.String()),
          address__city: Type.Optional(Type.String()),
          address__city__icontains: Type.Optional(Type.String()),
          address__city__iexact: Type.Optional(Type.String()),
          address__city__iregex: Type.Optional(Type.String()),
          address__city__istartswith: Type.Optional(Type.String()),
          address__city__search: Type.Optional(Type.String()),
          address__country: Type.Optional(Type.String()),
          address__country__icontains: Type.Optional(Type.String()),
          address__country__iexact: Type.Optional(Type.String()),
          address__country__iregex: Type.Optional(Type.String()),
          address__country__istartswith: Type.Optional(Type.String()),
          address__country__search: Type.Optional(Type.String()),
          address__country_code: Type.Optional(Type.String()),
          address__country_code__icontains: Type.Optional(Type.String()),
          address__country_code__iexact: Type.Optional(Type.String()),
          address__country_code__iregex: Type.Optional(Type.String()),
          address__country_code__istartswith: Type.Optional(Type.String()),
          address__country_code__search: Type.Optional(Type.String()),
          address__formatted_address: Type.Optional(Type.String()),
          address__formatted_address__icontains: Type.Optional(Type.String()),
          address__formatted_address__iexact: Type.Optional(Type.String()),
          address__formatted_address__iregex: Type.Optional(Type.String()),
          address__formatted_address__istartswith: Type.Optional(Type.String()),
          address__formatted_address__search: Type.Optional(Type.String()),
          address__postal_code: Type.Optional(Type.String()),
          address__postal_code__icontains: Type.Optional(Type.String()),
          address__postal_code__iexact: Type.Optional(Type.String()),
          address__postal_code__iregex: Type.Optional(Type.String()),
          address__postal_code__istartswith: Type.Optional(Type.String()),
          address__postal_code__search: Type.Optional(Type.String()),
          address__state: Type.Optional(Type.String()),
          address__state__icontains: Type.Optional(Type.String()),
          address__state__iexact: Type.Optional(Type.String()),
          address__state__iregex: Type.Optional(Type.String()),
          address__state__istartswith: Type.Optional(Type.String()),
          address__state__search: Type.Optional(Type.String()),
          address__street: Type.Optional(Type.String()),
          address__street__icontains: Type.Optional(Type.String()),
          address__street__iexact: Type.Optional(Type.String()),
          address__street__iregex: Type.Optional(Type.String()),
          address__street__istartswith: Type.Optional(Type.String()),
          address__street__search: Type.Optional(Type.String()),
          client: Type.Optional(Type.String()),
          contact__company: Type.Optional(Type.String()),
          contact__company__icontains: Type.Optional(Type.String()),
          contact__company__iexact: Type.Optional(Type.String()),
          contact__company__iregex: Type.Optional(Type.String()),
          contact__company__istartswith: Type.Optional(Type.String()),
          contact__company__search: Type.Optional(Type.String()),
          contact__emails__contained_by: Type.Optional(Type.String()),
          contact__emails__contains: Type.Optional(Type.String()),
          contact__emails__icontains: Type.Optional(Type.String()),
          contact__emails__iexact: Type.Optional(Type.String()),
          contact__emails__iregex: Type.Optional(Type.String()),
          contact__emails__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          contact__emails__istartswith: Type.Optional(Type.String()),
          contact__emails__overlap: Type.Optional(Type.String()),
          contact__emails__search: Type.Optional(Type.String()),
          contact__name: Type.Optional(Type.String()),
          contact__name__icontains: Type.Optional(Type.String()),
          contact__name__iexact: Type.Optional(Type.String()),
          contact__name__iregex: Type.Optional(Type.String()),
          contact__name__istartswith: Type.Optional(Type.String()),
          contact__name__search: Type.Optional(Type.String()),
          contact__notes: Type.Optional(Type.String()),
          contact__notes__icontains: Type.Optional(Type.String()),
          contact__notes__iexact: Type.Optional(Type.String()),
          contact__notes__iregex: Type.Optional(Type.String()),
          contact__notes__istartswith: Type.Optional(Type.String()),
          contact__notes__search: Type.Optional(Type.String()),
          contact__phones__contained_by: Type.Optional(Type.String()),
          contact__phones__contains: Type.Optional(Type.String()),
          contact__phones__icontains: Type.Optional(Type.String()),
          contact__phones__iexact: Type.Optional(Type.String()),
          contact__phones__iregex: Type.Optional(Type.String()),
          contact__phones__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          contact__phones__istartswith: Type.Optional(Type.String()),
          contact__phones__overlap: Type.Optional(Type.String()),
          contact__phones__search: Type.Optional(Type.String()),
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
          is_orderer: Type.Optional(Type.String()),
          is_receiver: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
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
          source: Type.Optional(Type.String()),
          source__icontains: Type.Optional(Type.String()),
          source__iexact: Type.Optional(Type.String()),
          source__iregex: Type.Optional(Type.String()),
          source__istartswith: Type.Optional(Type.String()),
          source__search: Type.Optional(Type.String()),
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
  .post(
    '/contact_addresses/',
    describeRoute({
      operationId: 'contact_addresses_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactAddressSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          address: Type.Object({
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
          client: Type.Optional(Type.String({ format: 'uri' })),
          contact: NestedContactSchema,
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.String({ format: 'uuid', readOnly: true }),
          is_orderer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_receiver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          source: Type.Optional(Type.String({ maxLength: 100 })),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          url: Type.String({ format: 'uri', readOnly: true }),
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
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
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
    '/contact_addresses/:id/',
    describeRoute({
      operationId: 'contact_addresses_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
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
    validator('json', toStandardSchemaV1(ContactAddressSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          address: Type.Object({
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
          client: Type.Optional(Type.String({ format: 'uri' })),
          contact: NestedContactSchema,
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.String({ format: 'uuid', readOnly: true }),
          is_orderer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_receiver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          source: Type.Optional(Type.String({ maxLength: 100 })),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          url: Type.String({ format: 'uri', readOnly: true }),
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
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(ContactAddressSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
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
    validator('json', toStandardSchemaV1(PatchedContactAddressSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String({ format: 'uri' })),
          address: Type.Optional(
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
          ),
          client: Type.Optional(Type.String({ format: 'uri' })),
          contact: Type.Optional(NestedContactSchema),
          created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
          is_orderer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_receiver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          source: Type.Optional(Type.String({ maxLength: 100 })),
          updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
