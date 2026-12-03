import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedDBInstancesOfferingRouter = t.router({
  getActionPurchaseReservedDBInstancesOffering: t.procedure
    .input(
      type({
        ReservedDBInstancesOfferingId: 'string',
        'ReservedDBInstanceId?': 'string',
        'DBInstanceCount?': 'number.integer',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'PurchaseReservedDBInstancesOffering'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedDBInstancesOffering: t.procedure
    .input(type({ Action: "'PurchaseReservedDBInstancesOffering'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
