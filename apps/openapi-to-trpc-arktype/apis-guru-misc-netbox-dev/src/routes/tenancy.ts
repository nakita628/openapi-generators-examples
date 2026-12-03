import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactAssignmentSchema,
  ContactGroupSchema,
  ContactRoleSchema,
  ContactSchema,
  NestedTagSchema,
  TenantGroupSchema,
  TenantSchema,
  WritableContactAssignmentSchema,
  WritableContactGroupSchema,
  WritableContactSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
} from '../components'

const t = initTRPC.create()

export const tenancyRouter = t.router({
  getTenancyContactAssignments: t.procedure
    .input(
      type({
        'id?': 'string',
        'content_type_id?': 'string',
        'object_id?': 'string',
        'priority?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'content_type?': 'string',
        'contact_id?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_type_id__n?': 'string',
        'object_id__n?': 'string',
        'object_id__lte?': 'string',
        'object_id__lt?': 'string',
        'object_id__gte?': 'string',
        'object_id__gt?': 'string',
        'priority__n?': 'string',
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
        'content_type__n?': 'string',
        'contact_id__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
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
        results: type(ContactAssignmentSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactAssignments: t.procedure
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContactAssignments: t.procedure
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactAssignments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactAssignments: t.procedure
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactAssignmentsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ContactAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactAssignmentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        contact: 'number.integer',
        content_type: 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'object?': type({}),
        object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'priority?': "'primary' | 'secondary' | 'tertiary' | 'inactive'",
        role: 'number.integer',
        'url?': 'string.url',
      }),
    )
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactAssignmentsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenancyContactAssignmentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        contact: 'number.integer',
        content_type: 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'object?': type({}),
        object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'priority?': "'primary' | 'secondary' | 'tertiary' | 'inactive'",
        role: 'number.integer',
        'url?': 'string.url',
      }),
    )
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactGroups: t.procedure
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
        results: type(ContactGroupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactGroups: t.procedure
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContactGroups: t.procedure
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactGroups: t.procedure
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ContactGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        '_depth?': 'number.integer',
        'contact_count?': 'number.integer',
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
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactGroupsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        '_depth?': 'number.integer',
        'contact_count?': 'number.integer',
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
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactRoles: t.procedure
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
        results: type(ContactRoleSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactRoles: t.procedure
    .input(ContactRoleSchema)
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContactRoles: t.procedure
    .input(ContactRoleSchema)
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactRoles: t.procedure
    .input(ContactRoleSchema)
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactRolesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ContactRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactRolesId: t.procedure
    .input(
      type({
        id: 'number.integer',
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
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactRolesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactRolesId: t.procedure
    .input(
      type({
        id: 'number.integer',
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
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContacts: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'title?': 'string',
        'phone?': 'string',
        'email?': 'string',
        'address?': 'string',
        'link?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'group_id?': 'string',
        'group?': 'string',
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
        'title__n?': 'string',
        'title__ic?': 'string',
        'title__nic?': 'string',
        'title__iew?': 'string',
        'title__niew?': 'string',
        'title__isw?': 'string',
        'title__nisw?': 'string',
        'title__ie?': 'string',
        'title__nie?': 'string',
        'title__empty?': 'string',
        'phone__n?': 'string',
        'phone__ic?': 'string',
        'phone__nic?': 'string',
        'phone__iew?': 'string',
        'phone__niew?': 'string',
        'phone__isw?': 'string',
        'phone__nisw?': 'string',
        'phone__ie?': 'string',
        'phone__nie?': 'string',
        'phone__empty?': 'string',
        'email__n?': 'string',
        'email__ic?': 'string',
        'email__nic?': 'string',
        'email__iew?': 'string',
        'email__niew?': 'string',
        'email__isw?': 'string',
        'email__nisw?': 'string',
        'email__ie?': 'string',
        'email__nie?': 'string',
        'email__empty?': 'string',
        'address__n?': 'string',
        'address__ic?': 'string',
        'address__nic?': 'string',
        'address__iew?': 'string',
        'address__niew?': 'string',
        'address__isw?': 'string',
        'address__nisw?': 'string',
        'address__ie?': 'string',
        'address__nie?': 'string',
        'address__empty?': 'string',
        'link__n?': 'string',
        'link__ic?': 'string',
        'link__nic?': 'string',
        'link__iew?': 'string',
        'link__niew?': 'string',
        'link__isw?': 'string',
        'link__nisw?': 'string',
        'link__ie?': 'string',
        'link__nie?': 'string',
        'link__empty?': 'string',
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
        'group_id__n?': 'string',
        'group__n?': 'string',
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
        results: type(ContactSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContacts: t.procedure
    .input(WritableContactSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContacts: t.procedure
    .input(WritableContactSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContacts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContacts: t.procedure
    .input(WritableContactSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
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
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'group?': 'number.integer | null',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'url?': 'string.url',
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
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
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'group?': 'number.integer | null',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'url?': 'string.url',
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenantGroups: t.procedure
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
        results: type(TenantGroupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenantGroups: t.procedure
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyTenantGroups: t.procedure
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenantGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenantGroups: t.procedure
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenantGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TenantGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenantGroupsId: t.procedure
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
        'tenant_count?': 'number.integer',
        'url?': 'string.url',
      }),
    )
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenantGroupsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenantGroupsId: t.procedure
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
        'tenant_count?': 'number.integer',
        'url?': 'string.url',
      }),
    )
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenants: t.procedure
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
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'group_id?': 'string',
        'group?': 'string',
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
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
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
        results: type(TenantSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenants: t.procedure
    .input(WritableTenantSchema)
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyTenants: t.procedure
    .input(WritableTenantSchema)
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenants: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenants: t.procedure
    .input(WritableTenantSchema)
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenantsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenantsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'circuit_count?': 'number.integer',
        'cluster_count?': 'number.integer',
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
        'device_count?': 'number.integer',
        'display?': 'string',
        'group?': 'number.integer | null',
        'ipaddress_count?': 'number.integer',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': 'number.integer',
        'rack_count?': 'number.integer',
        'site_count?': 'number.integer',
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
        'virtualmachine_count?': 'number.integer',
        'vlan_count?': 'number.integer',
        'vrf_count?': 'number.integer',
      }),
    )
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenantsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenantsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'circuit_count?': 'number.integer',
        'cluster_count?': 'number.integer',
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
        'device_count?': 'number.integer',
        'display?': 'string',
        'group?': 'number.integer | null',
        'ipaddress_count?': 'number.integer',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': 'number.integer',
        'rack_count?': 'number.integer',
        'site_count?': 'number.integer',
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
        'virtualmachine_count?': 'number.integer',
        'vlan_count?': 'number.integer',
        'vrf_count?': 'number.integer',
      }),
    )
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
