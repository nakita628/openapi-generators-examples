import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListImagePackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagePackagesRouter = t.router({
  postListImagePackages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        imageBuildVersionArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .describe(
            'Filter results for the ListImagePackages request by the Image Build Version ARN',
          ),
      }),
    )
    .output(ListImagePackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
