import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  GetParameterHistoryResultSchema,
  PSParameterNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParameterHistoryRouter = t.router({
  postXAmzTargetAmazonSSMGetParameterHistory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Name: type(PSParameterNameSchema).and(
          type('unknown').describe(
            'The name of the parameter for which you want to review history.',
          ),
        ),
        'WithDecryption?': type(BooleanSchema).and(
          type('unknown').describe(
            'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
          ),
        ),
      }),
    )
    .output(GetParameterHistoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
