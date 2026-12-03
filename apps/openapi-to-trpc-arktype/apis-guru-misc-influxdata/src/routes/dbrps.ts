import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DBRPSchema, DBRPsSchema, LinksSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      type({
        orgID: 'string',
        'id?': 'string',
        'bucketID?': 'string',
        'default?': 'boolean',
        'db?': 'string',
        'rp?': 'string',
      }),
    )
    .output(DBRPsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbrps: t.procedure
    .input(DBRPSchema)
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbrpsDbrpID: t.procedure
    .input(type({ orgID: 'string', dbrpID: 'string' }))
    .output(DBRPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure.input(type({ orgID: 'string', dbrpID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDbrpsDbrpID: t.procedure
    .input(
      type({
        orgID: 'string',
        dbrpID: 'string',
        'database?': type('string').describe('InfluxDB v1 database'),
        'default?': 'boolean',
        'links?': LinksSchema,
        'retention_policy?': type('string').describe('InfluxDB v1 retention policy'),
      }),
    )
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
