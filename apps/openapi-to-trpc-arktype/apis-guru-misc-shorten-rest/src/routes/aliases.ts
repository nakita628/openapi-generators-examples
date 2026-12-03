import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasModelSchema,
  CreateAliasResponseModelSchema,
  DestinationModelSchema,
  GetAliasesModelSchema,
  MetaTagModelSchema,
  SnippetModelSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .input(type({ 'domainName?': 'string', aliasName: 'string' }))
    .output(AliasModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliases: t.procedure
    .input(
      type({
        'domainName?': 'string',
        aliasName: 'string',
        'destinations?': type(DestinationModelSchema).array(),
        'metatags?': type(MetaTagModelSchema).array(),
        'snippets?': type(SnippetModelSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliases: t.procedure
    .input(
      type({
        'domainName?': 'string',
        'aliasName?': 'string',
        'destinations?': type(DestinationModelSchema).array(),
        'metatags?': type(MetaTagModelSchema).array(),
        'snippets?': type(SnippetModelSchema).array(),
      }),
    )
    .output(CreateAliasResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliases: t.procedure
    .input(type({ 'domainName?': 'string', aliasName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesAll: t.procedure
    .input(
      type({
        'domainName?': 'string',
        'continueFrom?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(GetAliasesModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
