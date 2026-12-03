import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmazonResourceNameSchema,
  ArtifactCategorySchema,
  ListArtifactsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListArtifactsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListArtifacts: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        arn: type(AmazonResourceNameSchema).and(
          type('unknown').describe('The run, job, suite, or test ARN.'),
        ),
        type: type(ArtifactCategorySchema).and(
          type('unknown').describe(
            "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
          ),
        ),
      }),
    )
    .output(ListArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
