import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceFarmArnSchema,
  ListTestGridSessionArtifactsResultSchema,
  TestGridSessionArtifactCategorySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifacts: t.procedure
    .input(
      type({
        'maxResult?': 'string',
        'nextToken?': 'string',
        sessionArn: type(DeviceFarmArnSchema).and(
          type('unknown').describe('The ARN of a <a>TestGridSession</a>. '),
        ),
        'type?': type(TestGridSessionArtifactCategorySchema).and(
          type('unknown').describe('Limit results to a specified type of artifact.'),
        ),
      }),
    )
    .output(ListTestGridSessionArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
