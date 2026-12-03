import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeProjectsResponseSchema, ProjectNamesSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeProjectsRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeProjects: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ProjectNames?': type(ProjectNamesSchema).and(
          type('unknown').describe(
            "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
          ),
        ),
      }),
    )
    .output(DescribeProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
