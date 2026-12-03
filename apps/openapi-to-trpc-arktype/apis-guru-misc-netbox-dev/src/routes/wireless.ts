import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NestedTagSchema,
  WirelessLANGroupSchema,
  WirelessLANSchema,
  WirelessLinkSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLANSchema,
  WritableWirelessLinkSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessRouter = t.router({
  getWirelessWirelessLanGroups: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WirelessLANGroupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroups: t.procedure
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLanGroups: t.procedure
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLanGroups: t.procedure
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLanGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WirelessLANGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        '_depth?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': 'number.integer | null',
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
        'wirelesslan_count?': 'number.integer',
      }),
    )
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLanGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        '_depth?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': 'number.integer | null',
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
        'wirelesslan_count?': 'number.integer',
      }),
    )
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLans: t.procedure
    .input(
      type({
        'id?': 'string',
        'ssid?': 'string',
        'auth_psk?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'status?': 'string',
        'vlan_id?': 'string',
        'auth_type?': 'string',
        'auth_cipher?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'ssid__n?': 'string',
        'ssid__ic?': 'string',
        'ssid__nic?': 'string',
        'ssid__iew?': 'string',
        'ssid__niew?': 'string',
        'ssid__isw?': 'string',
        'ssid__nisw?': 'string',
        'ssid__ie?': 'string',
        'ssid__nie?': 'string',
        'ssid__empty?': 'string',
        'auth_psk__n?': 'string',
        'auth_psk__ic?': 'string',
        'auth_psk__nic?': 'string',
        'auth_psk__iew?': 'string',
        'auth_psk__niew?': 'string',
        'auth_psk__isw?': 'string',
        'auth_psk__nisw?': 'string',
        'auth_psk__ie?': 'string',
        'auth_psk__nie?': 'string',
        'auth_psk__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'status__n?': 'string',
        'vlan_id__n?': 'string',
        'auth_type__n?': 'string',
        'auth_cipher__n?': 'string',
        'ordering?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WirelessLANSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLans: t.procedure
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLans: t.procedure
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLans: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLans: t.procedure
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLansId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WirelessLANSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLansId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'auth_cipher?': "'auto' | 'tkip' | 'aes'",
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
        'comments?': 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'group?': 'number.integer | null',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        ssid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'status?': "'active' | 'reserved' | 'disabled' | 'deprecated'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'url?': 'string.url',
        'vlan?': 'number.integer | null',
      }),
    )
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLansId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLansId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'auth_cipher?': "'auto' | 'tkip' | 'aes'",
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
        'comments?': 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'group?': 'number.integer | null',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        ssid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'status?': "'active' | 'reserved' | 'disabled' | 'deprecated'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'url?': 'string.url',
        'vlan?': 'number.integer | null',
      }),
    )
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinks: t.procedure
    .input(
      type({
        'id?': 'string',
        'ssid?': 'string',
        'auth_psk?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'interface_a_id?': 'string',
        'interface_b_id?': 'string',
        'status?': 'string',
        'auth_type?': 'string',
        'auth_cipher?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'ssid__n?': 'string',
        'ssid__ic?': 'string',
        'ssid__nic?': 'string',
        'ssid__iew?': 'string',
        'ssid__niew?': 'string',
        'ssid__isw?': 'string',
        'ssid__nisw?': 'string',
        'ssid__ie?': 'string',
        'ssid__nie?': 'string',
        'ssid__empty?': 'string',
        'auth_psk__n?': 'string',
        'auth_psk__ic?': 'string',
        'auth_psk__nic?': 'string',
        'auth_psk__iew?': 'string',
        'auth_psk__niew?': 'string',
        'auth_psk__isw?': 'string',
        'auth_psk__nisw?': 'string',
        'auth_psk__ie?': 'string',
        'auth_psk__nie?': 'string',
        'auth_psk__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'interface_a_id__n?': 'string',
        'interface_a_id__lte?': 'string',
        'interface_a_id__lt?': 'string',
        'interface_a_id__gte?': 'string',
        'interface_a_id__gt?': 'string',
        'interface_b_id__n?': 'string',
        'interface_b_id__lte?': 'string',
        'interface_b_id__lt?': 'string',
        'interface_b_id__gte?': 'string',
        'interface_b_id__gt?': 'string',
        'status__n?': 'string',
        'auth_type__n?': 'string',
        'auth_cipher__n?': 'string',
        'ordering?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WirelessLinkSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinks: t.procedure
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLinks: t.procedure
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLinks: t.procedure
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WirelessLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'auth_cipher?': "'auto' | 'tkip' | 'aes'",
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
        'comments?': 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        interface_a: 'number.integer',
        interface_b: 'number.integer',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'ssid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'status?': "'connected' | 'planned' | 'decommissioning'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'url?': 'string.url',
      }),
    )
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinksId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLinksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'auth_cipher?': "'auto' | 'tkip' | 'aes'",
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
        'comments?': 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        interface_a: 'number.integer',
        interface_b: 'number.integer',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'ssid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'status?': "'connected' | 'planned' | 'decommissioning'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'url?': 'string.url',
      }),
    )
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
