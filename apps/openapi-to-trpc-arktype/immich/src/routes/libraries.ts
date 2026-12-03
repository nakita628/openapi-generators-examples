import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateLibraryDtoSchema,
  LibraryResponseDtoSchema,
  LibraryStatsResponseDtoSchema,
  ValidateLibraryResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const librariesRouter = t.router({
  getLibraries: t.procedure.output(type(LibraryResponseDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraries: t.procedure
    .input(CreateLibraryDtoSchema)
    .output(LibraryResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibrariesId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(LibraryResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLibrariesId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'exclusionPatterns?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe('Exclusion patterns (max 128)'),
        'importPaths?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe('Import paths (max 128)'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Library name'),
      }),
    )
    .output(LibraryResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibrariesId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrariesIdScan: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibrariesIdStatistics: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(LibraryStatsResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrariesIdValidate: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'exclusionPatterns?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe('Exclusion patterns (max 128)'),
        'importPaths?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe('Import paths to validate (max 128)'),
      }),
    )
    .output(ValidateLibraryResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
