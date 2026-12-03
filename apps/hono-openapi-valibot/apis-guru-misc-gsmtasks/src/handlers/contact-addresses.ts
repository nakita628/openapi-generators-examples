import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          account: v.string(),
          address__apartment_number: v.string(),
          address__apartment_number__icontains: v.string(),
          address__apartment_number__iexact: v.string(),
          address__apartment_number__iregex: v.string(),
          address__apartment_number__istartswith: v.string(),
          address__apartment_number__search: v.string(),
          address__city: v.string(),
          address__city__icontains: v.string(),
          address__city__iexact: v.string(),
          address__city__iregex: v.string(),
          address__city__istartswith: v.string(),
          address__city__search: v.string(),
          address__country: v.string(),
          address__country__icontains: v.string(),
          address__country__iexact: v.string(),
          address__country__iregex: v.string(),
          address__country__istartswith: v.string(),
          address__country__search: v.string(),
          address__country_code: v.string(),
          address__country_code__icontains: v.string(),
          address__country_code__iexact: v.string(),
          address__country_code__iregex: v.string(),
          address__country_code__istartswith: v.string(),
          address__country_code__search: v.string(),
          address__formatted_address: v.string(),
          address__formatted_address__icontains: v.string(),
          address__formatted_address__iexact: v.string(),
          address__formatted_address__iregex: v.string(),
          address__formatted_address__istartswith: v.string(),
          address__formatted_address__search: v.string(),
          address__postal_code: v.string(),
          address__postal_code__icontains: v.string(),
          address__postal_code__iexact: v.string(),
          address__postal_code__iregex: v.string(),
          address__postal_code__istartswith: v.string(),
          address__postal_code__search: v.string(),
          address__state: v.string(),
          address__state__icontains: v.string(),
          address__state__iexact: v.string(),
          address__state__iregex: v.string(),
          address__state__istartswith: v.string(),
          address__state__search: v.string(),
          address__street: v.string(),
          address__street__icontains: v.string(),
          address__street__iexact: v.string(),
          address__street__iregex: v.string(),
          address__street__istartswith: v.string(),
          address__street__search: v.string(),
          client: v.string(),
          contact__company: v.string(),
          contact__company__icontains: v.string(),
          contact__company__iexact: v.string(),
          contact__company__iregex: v.string(),
          contact__company__istartswith: v.string(),
          contact__company__search: v.string(),
          contact__emails__contained_by: v.string(),
          contact__emails__contains: v.string(),
          contact__emails__icontains: v.string(),
          contact__emails__iexact: v.string(),
          contact__emails__iregex: v.string(),
          contact__emails__isnull: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          contact__emails__istartswith: v.string(),
          contact__emails__overlap: v.string(),
          contact__emails__search: v.string(),
          contact__name: v.string(),
          contact__name__icontains: v.string(),
          contact__name__iexact: v.string(),
          contact__name__iregex: v.string(),
          contact__name__istartswith: v.string(),
          contact__name__search: v.string(),
          contact__notes: v.string(),
          contact__notes__icontains: v.string(),
          contact__notes__iexact: v.string(),
          contact__notes__iregex: v.string(),
          contact__notes__istartswith: v.string(),
          contact__notes__search: v.string(),
          contact__phones__contained_by: v.string(),
          contact__phones__contains: v.string(),
          contact__phones__icontains: v.string(),
          contact__phones__iexact: v.string(),
          contact__phones__iregex: v.string(),
          contact__phones__isnull: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          contact__phones__istartswith: v.string(),
          contact__phones__overlap: v.string(),
          contact__phones__search: v.string(),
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
          is_orderer: v.string(),
          is_receiver: v.string(),
          ordering: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source: v.string(),
          source__icontains: v.string(),
          source__iexact: v.string(),
          source__iregex: v.string(),
          source__istartswith: v.string(),
          source__search: v.string(),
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
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', ContactAddressSchema),
    validator(
      'form',
      v.object({
        account: v.pipe(v.string(), v.url()),
        address: v.object({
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
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: v.partial(
          v.object({
            company: v.pipe(v.string(), v.maxCodePoints(200)),
            emails: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(100))),
            ),
            name: v.pipe(v.string(), v.maxCodePoints(200)),
            notes: v.string(),
            phones: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(100))),
            ),
          }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_orderer: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_receiver: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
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
    validator('json', ContactAddressSchema),
    validator(
      'form',
      v.object({
        account: v.pipe(v.string(), v.url()),
        address: v.object({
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
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: v.partial(
          v.object({
            company: v.pipe(v.string(), v.maxCodePoints(200)),
            emails: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(100))),
            ),
            name: v.pipe(v.string(), v.maxCodePoints(200)),
            notes: v.string(),
            phones: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(100))),
            ),
          }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_orderer: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_receiver: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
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
    validator('json', PatchedContactAddressSchema),
    validator(
      'form',
      v.partial(
        v.object({
          account: v.pipe(v.string(), v.url()),
          address: v.object({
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
          client: v.pipe(v.string(), v.url()),
          contact: v.partial(
            v.object({
              company: v.pipe(v.string(), v.maxCodePoints(200)),
              emails: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
              name: v.pipe(v.string(), v.maxCodePoints(200)),
              notes: v.string(),
              phones: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
            }),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          external_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          is_orderer: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_receiver: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          source: v.pipe(v.string(), v.maxCodePoints(100)),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
