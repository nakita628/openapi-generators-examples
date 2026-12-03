import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(type({ 'Contract?': 'string' }))
    .output(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'FirstName?': 'string',
        'Name?': 'string',
        'PrivateSpaceId?': 'string',
        'Sex?': "'male' | 'female'",
        'Status?': "'validated' | 'not validated'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfile: t.procedure
    .input(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfile: t.procedure
    .input(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileEmail: t.procedure
    .input(
      type(type({ 'Email?': 'string' })).or(
        type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfileIdFile: t.procedure
    .input(type({ 'Contract?': 'string' }))
    .output(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string' }),
        'Name?': 'string',
        'PrivateSpaceId?': 'string',
        'Sex?': "'male' | 'female'",
        'Status?': "'validated' | 'not validated'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileMobile: t.procedure
    .input(
      type(type({ 'Mobile?': 'string' })).or(
        type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
