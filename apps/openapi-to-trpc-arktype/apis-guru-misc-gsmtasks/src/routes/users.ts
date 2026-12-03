import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NestedAddressSchema, PaginatedUserListSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'cursor?': 'number.integer',
        'format?': "'json' | 'xml'",
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        'format?': "'json' | 'xml'",
        'address?': NestedAddressSchema,
        display_name: 'string',
        email: 'string.email',
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        id: 'string.uuid',
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'password?': 'string',
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        url: 'string.url',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(type({ 'format?': "'json' | 'xml'", id: 'string.uuid' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xml'",
        id: 'string.uuid',
        'address?': NestedAddressSchema,
        display_name: 'string',
        email: 'string.email',
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        url: 'string.url',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(type({ 'format?': "'json' | 'xml'", id: 'string.uuid' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xml'",
        id: 'string.uuid',
        'address?': NestedAddressSchema,
        'display_name?': 'string',
        'email?': 'string.email',
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'url?': 'string.url',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdActivate: t.procedure
    .input(
      type({
        'format?': "'json' | 'xml'",
        id: 'string.uuid',
        'password?': 'string',
        token: 'string.uuid',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOnDuty: t.procedure
    .input(type({ 'format?': "'json' | 'xml'", id: 'string.uuid' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdOnDuty: t.procedure
    .input(type({ 'format?': "'json' | 'xml'", id: 'string.uuid', account: 'string.url' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdOnDuty: t.procedure
    .input(type({ 'format?': "'json' | 'xml'", id: 'string.uuid' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
