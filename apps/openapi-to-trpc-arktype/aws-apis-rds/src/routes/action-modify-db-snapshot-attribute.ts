import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBSnapshotAttributeRouter = t.router({
  getActionModifyDBSnapshotAttribute: t.procedure
    .input(
      type({
        DBSnapshotIdentifier: 'string',
        AttributeName: 'string',
        'ValuesToAdd?': type(type(StringSchema).and('unknown')).array(),
        'ValuesToRemove?': type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyDBSnapshotAttribute'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSnapshotAttribute: t.procedure
    .input(type({ Action: "'ModifyDBSnapshotAttribute'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
