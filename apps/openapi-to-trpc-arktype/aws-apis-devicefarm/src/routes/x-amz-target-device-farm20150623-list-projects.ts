import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListProjects: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'arn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe(
            'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
          ),
        ),
      }),
    )
    .output(ListProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
