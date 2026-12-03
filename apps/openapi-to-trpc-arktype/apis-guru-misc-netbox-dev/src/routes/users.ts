import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GroupSchema,
  IPNetworkSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersGroups: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'q?': 'string',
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
        results: type(GroupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'display?': 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'url?': 'string.url',
        'user_count?': 'number.integer',
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersGroupsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'display?': 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'url?': 'string.url',
        'user_count?': 'number.integer',
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPermissions: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'enabled?': 'string',
        'object_types?': 'string',
        'description?': 'string',
        'q?': 'string',
        'user_id?': 'string',
        'user?': 'string',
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
        'object_types__n?': 'string',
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
        'user_id__n?': 'string',
        'user__n?': 'string',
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
        results: type(ObjectPermissionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersPermissions: t.procedure
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPermissions: t.procedure
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersPermissions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersPermissions: t.procedure
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPermissionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ObjectPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersPermissionsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        actions: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        )
          .array()
          .describe('The list of actions granted by this permission'),
        'constraints?': type(type({}))
          .or('null')
          .describe('Queryset filter matching the applicable objects of the selected type(s)'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'enabled?': 'boolean',
        'groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        object_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'url?': 'string.url',
        'users?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersPermissionsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersPermissionsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        actions: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        )
          .array()
          .describe('The list of actions granted by this permission'),
        'constraints?': type(type({}))
          .or('null')
          .describe('Queryset filter matching the applicable objects of the selected type(s)'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'enabled?': 'boolean',
        'groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        object_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'url?': 'string.url',
        'users?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokens: t.procedure
    .input(
      type({
        'id?': 'string',
        'key?': 'string',
        'write_enabled?': 'string',
        'description?': 'string',
        'q?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'expires?': 'string',
        'expires__gte?': 'string',
        'expires__lte?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'key__n?': 'string',
        'key__ic?': 'string',
        'key__nic?': 'string',
        'key__iew?': 'string',
        'key__niew?': 'string',
        'key__isw?': 'string',
        'key__nisw?': 'string',
        'key__ie?': 'string',
        'key__nie?': 'string',
        'key__empty?': 'string',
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
        'user_id__n?': 'string',
        'user__n?': 'string',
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
        results: type(TokenSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTokens: t.procedure
    .input(WritableTokenSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokens: t.procedure
    .input(WritableTokenSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokens: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersTokens: t.procedure
    .input(WritableTokenSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensProvision: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTokensId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTokensId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'allowed_ips?': type(IPNetworkSchema).array(),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
        ),
        'last_used?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'url?': 'string.url',
        user: 'number.integer',
        'write_enabled?': type('boolean').describe(
          'Permit create/update/delete operations using this key',
        ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersTokensId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'allowed_ips?': type(IPNetworkSchema).array(),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
        ),
        'last_used?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'url?': 'string.url',
        user: 'number.integer',
        'write_enabled?': type('boolean').describe(
          'Permit create/update/delete operations using this key',
        ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsers: t.procedure
    .input(
      type({
        'id?': 'string',
        'username?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'email?': 'string',
        'is_staff?': 'string',
        'is_active?': 'string',
        'q?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'username__n?': 'string',
        'username__ic?': 'string',
        'username__nic?': 'string',
        'username__iew?': 'string',
        'username__niew?': 'string',
        'username__isw?': 'string',
        'username__nisw?': 'string',
        'username__ie?': 'string',
        'username__nie?': 'string',
        'username__empty?': 'string',
        'first_name__n?': 'string',
        'first_name__ic?': 'string',
        'first_name__nic?': 'string',
        'first_name__iew?': 'string',
        'first_name__niew?': 'string',
        'first_name__isw?': 'string',
        'first_name__nisw?': 'string',
        'first_name__ie?': 'string',
        'first_name__nie?': 'string',
        'first_name__empty?': 'string',
        'last_name__n?': 'string',
        'last_name__ic?': 'string',
        'last_name__nic?': 'string',
        'last_name__iew?': 'string',
        'last_name__niew?': 'string',
        'last_name__isw?': 'string',
        'last_name__nisw?': 'string',
        'last_name__ie?': 'string',
        'last_name__nie?': 'string',
        'last_name__empty?': 'string',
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
        results: type(UserSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsers: t.procedure
    .input(WritableUserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsers: t.procedure
    .input(WritableUserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUsers: t.procedure
    .input(WritableUserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display?': 'string',
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'groups?': type(
          type('number.integer').describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'is_staff?': type('boolean').describe(
          'Designates whether the user can log into this admin site.',
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'url?': 'string.url',
        username: type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display?': 'string',
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'groups?': type(
          type('number.integer').describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'is_staff?': type('boolean').describe(
          'Designates whether the user can log into this admin site.',
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'url?': 'string.url',
        username: type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
