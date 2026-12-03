import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactAddressSchema,
  NestedAddressSchema,
  NestedContactSchema,
  PaginatedContactAddressListSchema,
} from '../components'

const t = initTRPC.create()

export const contactAddressesRouter = t.router({
  getContactAddresses: t.procedure
    .input(
      type({
        'account?': 'string',
        'address__apartment_number?': 'string',
        'address__apartment_number__icontains?': 'string',
        'address__apartment_number__iexact?': 'string',
        'address__apartment_number__iregex?': 'string',
        'address__apartment_number__istartswith?': 'string',
        'address__apartment_number__search?': 'string',
        'address__city?': 'string',
        'address__city__icontains?': 'string',
        'address__city__iexact?': 'string',
        'address__city__iregex?': 'string',
        'address__city__istartswith?': 'string',
        'address__city__search?': 'string',
        'address__country?': 'string',
        'address__country__icontains?': 'string',
        'address__country__iexact?': 'string',
        'address__country__iregex?': 'string',
        'address__country__istartswith?': 'string',
        'address__country__search?': 'string',
        'address__country_code?': 'string',
        'address__country_code__icontains?': 'string',
        'address__country_code__iexact?': 'string',
        'address__country_code__iregex?': 'string',
        'address__country_code__istartswith?': 'string',
        'address__country_code__search?': 'string',
        'address__formatted_address?': 'string',
        'address__formatted_address__icontains?': 'string',
        'address__formatted_address__iexact?': 'string',
        'address__formatted_address__iregex?': 'string',
        'address__formatted_address__istartswith?': 'string',
        'address__formatted_address__search?': 'string',
        'address__postal_code?': 'string',
        'address__postal_code__icontains?': 'string',
        'address__postal_code__iexact?': 'string',
        'address__postal_code__iregex?': 'string',
        'address__postal_code__istartswith?': 'string',
        'address__postal_code__search?': 'string',
        'address__state?': 'string',
        'address__state__icontains?': 'string',
        'address__state__iexact?': 'string',
        'address__state__iregex?': 'string',
        'address__state__istartswith?': 'string',
        'address__state__search?': 'string',
        'address__street?': 'string',
        'address__street__icontains?': 'string',
        'address__street__iexact?': 'string',
        'address__street__iregex?': 'string',
        'address__street__istartswith?': 'string',
        'address__street__search?': 'string',
        'client?': 'string',
        'contact__company?': 'string',
        'contact__company__icontains?': 'string',
        'contact__company__iexact?': 'string',
        'contact__company__iregex?': 'string',
        'contact__company__istartswith?': 'string',
        'contact__company__search?': 'string',
        'contact__emails__contained_by?': 'string',
        'contact__emails__contains?': 'string',
        'contact__emails__icontains?': 'string',
        'contact__emails__iexact?': 'string',
        'contact__emails__iregex?': 'string',
        'contact__emails__isnull?': 'boolean',
        'contact__emails__istartswith?': 'string',
        'contact__emails__overlap?': 'string',
        'contact__emails__search?': 'string',
        'contact__name?': 'string',
        'contact__name__icontains?': 'string',
        'contact__name__iexact?': 'string',
        'contact__name__iregex?': 'string',
        'contact__name__istartswith?': 'string',
        'contact__name__search?': 'string',
        'contact__notes?': 'string',
        'contact__notes__icontains?': 'string',
        'contact__notes__iexact?': 'string',
        'contact__notes__iregex?': 'string',
        'contact__notes__istartswith?': 'string',
        'contact__notes__search?': 'string',
        'contact__phones__contained_by?': 'string',
        'contact__phones__contains?': 'string',
        'contact__phones__icontains?': 'string',
        'contact__phones__iexact?': 'string',
        'contact__phones__iregex?': 'string',
        'contact__phones__isnull?': 'boolean',
        'contact__phones__istartswith?': 'string',
        'contact__phones__overlap?': 'string',
        'contact__phones__search?': 'string',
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
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'is_orderer?': 'string',
        'is_receiver?': 'string',
        'ordering?': 'string',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source?': 'string',
        'source__icontains?': 'string',
        'source__iexact?': 'string',
        'source__iregex?': 'string',
        'source__istartswith?': 'string',
        'source__search?': 'string',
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
    )
    .output(PaginatedContactAddressListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactAddresses: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        account: 'string.url',
        address: NestedAddressSchema,
        'client?': 'string.url',
        contact: NestedContactSchema,
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        id: 'string.uuid',
        'is_orderer?': 'boolean',
        'is_receiver?': 'boolean',
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
      }),
    )
    .output(ContactAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactAddressesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(ContactAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactAddressesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        account: 'string.url',
        address: NestedAddressSchema,
        'client?': 'string.url',
        contact: NestedContactSchema,
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'is_orderer?': 'boolean',
        'is_receiver?': 'boolean',
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
      }),
    )
    .output(ContactAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactAddressesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'account?': 'string.url',
        'address?': NestedAddressSchema,
        'client?': 'string.url',
        'contact?': NestedContactSchema,
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'is_orderer?': 'boolean',
        'is_receiver?': 'boolean',
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
      }),
    )
    .output(ContactAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
