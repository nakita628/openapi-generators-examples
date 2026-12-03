import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingStrings: t.procedure
    .input(
      type({
        'enum?': type('0 | 1 | 2').describe("A regular ol' enum"),
        'enum *required': type('0 | 1 | 2').describe("A regular ol' enum"),
        'enum (with default)?': type('0 | 1 | 2').describe('This enum has a `default` of `1`.'),
        'enum (with default) *required': type('0 | 1 | 2').describe(
          'A required enum with a default (if a field is required it should probably always have a default, eh?)',
        ),
        'enum (with example)?': type('0 | 1 | 2').describe('This enum has a `example` of `1`.'),
        'enum (with example) *required': type('0 | 1 | 2').describe(
          'This enum has a `example` of `1` and is required.',
        ),
        'enum (with empty option)?': type("'' | 0 | 1 | 2").describe(
          'This enum has an empty string (`""`) as one of its available options.',
        ),
        'enum (with duplicate options)?': type("'' | '' | 0 | 2 | 2").describe(
          'This enum has multiple duplicate options, they should get deduped in the UI',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnythingStrings: t.procedure
    .input(
      type({
        'enum?': type('true | false').describe("A regular ol' enum"),
        'enum *required': type('true | false').describe("A regular ol' enum"),
        'enum (with default)?': type('true | false').describe(
          'This enum has a `default` of `false`.',
        ),
        'enum (with default) *required': type('true | false').describe(
          'A required enum with a default (if a field is required it should probably always have a default, eh?)',
        ),
        'enum (with example) *required': 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingStrings: t.procedure
    .input(
      type({
        'enum?': type("'available' | 'pending' | 'sold'").describe("A regular ol' enum"),
        'enum *required': type("'available' | 'pending' | 'sold'").describe("A regular ol' enum"),
        'enum (with default)?': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `default` of `available`.',
        ),
        'enum (with default) *required': type("'available' | 'pending' | 'sold'").describe(
          'A required enum with a default (if a field is required it should probably always have a default, eh?)',
        ),
        'enum (with example)?': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `example` of `pending`.',
        ),
        'enum (with example) *required': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `example` of `pending` and is required.',
        ),
        'enum (with non-value example)?': type("'available' | 'pending' | 'sold'").describe(
          "This enum has an example that isn't part of the enum, so the option does not get hidden",
        ),
        'enum (with non-value example) *required': type(
          "'available' | 'pending' | 'sold'",
        ).describe(
          "This enum has an example that isn't part of the enum, so the option does not get hidden",
        ),
        'enum (with empty option)?': type("'' | 'available' | 'pending' | 'sold'").describe(
          'This enum has an empty string (`""`) as one of its available options.',
        ),
        'enum (with duplicate options)?': type("'' | '' | 'available' | 'available'").describe(
          'This enum has multiple duplicate options, they should get deduped in the UI',
        ),
        'enum (with empty option and empty default)?': type("''").describe(
          'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
