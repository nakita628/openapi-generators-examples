import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(PaginatedContactAddressListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedContactAddressListSchema),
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
      z.object({
        account: z.string().exactOptional(),
        address__apartment_number: z.string().exactOptional(),
        address__apartment_number__icontains: z.string().exactOptional(),
        address__apartment_number__iexact: z.string().exactOptional(),
        address__apartment_number__iregex: z.string().exactOptional(),
        address__apartment_number__istartswith: z.string().exactOptional(),
        address__apartment_number__search: z.string().exactOptional(),
        address__city: z.string().exactOptional(),
        address__city__icontains: z.string().exactOptional(),
        address__city__iexact: z.string().exactOptional(),
        address__city__iregex: z.string().exactOptional(),
        address__city__istartswith: z.string().exactOptional(),
        address__city__search: z.string().exactOptional(),
        address__country: z.string().exactOptional(),
        address__country__icontains: z.string().exactOptional(),
        address__country__iexact: z.string().exactOptional(),
        address__country__iregex: z.string().exactOptional(),
        address__country__istartswith: z.string().exactOptional(),
        address__country__search: z.string().exactOptional(),
        address__country_code: z.string().exactOptional(),
        address__country_code__icontains: z.string().exactOptional(),
        address__country_code__iexact: z.string().exactOptional(),
        address__country_code__iregex: z.string().exactOptional(),
        address__country_code__istartswith: z.string().exactOptional(),
        address__country_code__search: z.string().exactOptional(),
        address__formatted_address: z.string().exactOptional(),
        address__formatted_address__icontains: z.string().exactOptional(),
        address__formatted_address__iexact: z.string().exactOptional(),
        address__formatted_address__iregex: z.string().exactOptional(),
        address__formatted_address__istartswith: z.string().exactOptional(),
        address__formatted_address__search: z.string().exactOptional(),
        address__postal_code: z.string().exactOptional(),
        address__postal_code__icontains: z.string().exactOptional(),
        address__postal_code__iexact: z.string().exactOptional(),
        address__postal_code__iregex: z.string().exactOptional(),
        address__postal_code__istartswith: z.string().exactOptional(),
        address__postal_code__search: z.string().exactOptional(),
        address__state: z.string().exactOptional(),
        address__state__icontains: z.string().exactOptional(),
        address__state__iexact: z.string().exactOptional(),
        address__state__iregex: z.string().exactOptional(),
        address__state__istartswith: z.string().exactOptional(),
        address__state__search: z.string().exactOptional(),
        address__street: z.string().exactOptional(),
        address__street__icontains: z.string().exactOptional(),
        address__street__iexact: z.string().exactOptional(),
        address__street__iregex: z.string().exactOptional(),
        address__street__istartswith: z.string().exactOptional(),
        address__street__search: z.string().exactOptional(),
        client: z.string().exactOptional(),
        contact__company: z.string().exactOptional(),
        contact__company__icontains: z.string().exactOptional(),
        contact__company__iexact: z.string().exactOptional(),
        contact__company__iregex: z.string().exactOptional(),
        contact__company__istartswith: z.string().exactOptional(),
        contact__company__search: z.string().exactOptional(),
        contact__emails__contained_by: z.string().exactOptional(),
        contact__emails__contains: z.string().exactOptional(),
        contact__emails__icontains: z.string().exactOptional(),
        contact__emails__iexact: z.string().exactOptional(),
        contact__emails__iregex: z.string().exactOptional(),
        contact__emails__isnull: z.stringbool().exactOptional(),
        contact__emails__istartswith: z.string().exactOptional(),
        contact__emails__overlap: z.string().exactOptional(),
        contact__emails__search: z.string().exactOptional(),
        contact__name: z.string().exactOptional(),
        contact__name__icontains: z.string().exactOptional(),
        contact__name__iexact: z.string().exactOptional(),
        contact__name__iregex: z.string().exactOptional(),
        contact__name__istartswith: z.string().exactOptional(),
        contact__name__search: z.string().exactOptional(),
        contact__notes: z.string().exactOptional(),
        contact__notes__icontains: z.string().exactOptional(),
        contact__notes__iexact: z.string().exactOptional(),
        contact__notes__iregex: z.string().exactOptional(),
        contact__notes__istartswith: z.string().exactOptional(),
        contact__notes__search: z.string().exactOptional(),
        contact__phones__contained_by: z.string().exactOptional(),
        contact__phones__contains: z.string().exactOptional(),
        contact__phones__icontains: z.string().exactOptional(),
        contact__phones__iexact: z.string().exactOptional(),
        contact__phones__iregex: z.string().exactOptional(),
        contact__phones__isnull: z.stringbool().exactOptional(),
        contact__phones__istartswith: z.string().exactOptional(),
        contact__phones__overlap: z.string().exactOptional(),
        contact__phones__search: z.string().exactOptional(),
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
        is_orderer: z.string().exactOptional(),
        is_receiver: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source: z.string().exactOptional(),
        source__icontains: z.string().exactOptional(),
        source__iexact: z.string().exactOptional(),
        source__iregex: z.string().exactOptional(),
        source__istartswith: z.string().exactOptional(),
        source__search: z.string().exactOptional(),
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
  .post(
    '/contact_addresses/',
    describeRoute({
      operationId: 'contact_addresses_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ContactAddressSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ContactAddressSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', ContactAddressSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        address: z.object({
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
        }),
        client: z.url().exactOptional(),
        contact: z.object({
          company: z.string().max(200).exactOptional(),
          emails: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(100)),
            )
            .exactOptional(),
          name: z.string().max(200).exactOptional(),
          notes: z.string().exactOptional(),
          phones: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(100)),
            )
            .exactOptional(),
        }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        is_orderer: z.stringbool().exactOptional(),
        is_receiver: z.stringbool().exactOptional(),
        source: z.string().max(100).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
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
            'application/json; version=2.4.13': { schema: resolver(ContactAddressSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ContactAddressSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact_addresses/:id/',
    describeRoute({
      operationId: 'contact_addresses_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ContactAddressSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ContactAddressSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', ContactAddressSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        address: z.object({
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
        }),
        client: z.url().exactOptional(),
        contact: z.object({
          company: z.string().max(200).exactOptional(),
          emails: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(100)),
            )
            .exactOptional(),
          name: z.string().max(200).exactOptional(),
          notes: z.string().exactOptional(),
          phones: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(100)),
            )
            .exactOptional(),
        }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        is_orderer: z.stringbool().exactOptional(),
        is_receiver: z.stringbool().exactOptional(),
        source: z.string().max(100).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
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
            'application/json; version=2.4.13': { schema: resolver(ContactAddressSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ContactAddressSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_addresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedContactAddressSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        address: z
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
          .exactOptional(),
        client: z.url().exactOptional(),
        contact: z
          .object({
            company: z.string().max(200).exactOptional(),
            emails: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
            name: z.string().max(200).exactOptional(),
            notes: z.string().exactOptional(),
            phones: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
          })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        is_orderer: z.stringbool().exactOptional(),
        is_receiver: z.stringbool().exactOptional(),
        source: z.string().max(100).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
