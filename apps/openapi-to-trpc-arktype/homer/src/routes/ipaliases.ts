import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

const t = initTRPC.create()

export const ipaliasesRouter = t.router({
  getIpaliases: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'filter[alias]?': 'string',
        'filter[ip]?': 'string',
        'filter[capture_id]?': 'string',
      }),
    )
    .output(AliasListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpaliases: t.procedure
    .input(AliasStructSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpaliasesAliasId: t.procedure
    .input(
      type({
        aliasId: 'string',
        'id?': 'number.integer',
        'guid?': 'string',
        'alias?': 'string',
        'ip?': 'string',
        'port?': 'number.integer',
        'mask?': 'number.integer',
        'capture_id?': 'string',
        'status?': 'boolean',
        'custom_image?': type('string').describe(
          'Optional image URL shown with this alias in the UI / enriched rows',
        ),
        'tag1?': type('string').describe('Free-form tag (e.g. device type)'),
        'tag2?': type('string').describe('Free-form tag (e.g. OS)'),
        'tag3?': 'string',
        'tag4?': 'string',
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpaliasesAliasId: t.procedure.input(type({ aliasId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
