import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmazonCodeGuruProfilerIntegrationSchema,
  DescribeEventSourcesConfigResponseSchema,
  UpdateEventSourcesConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventSourcesRouter = t.router({
  putEventSources: t.procedure
    .input(
      type({
        'EventSources?': type({
          'AmazonCodeGuruProfiler?': type(AmazonCodeGuruProfilerIntegrationSchema).and(
            type('unknown').describe(
              'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
            ),
          ),
        }).describe(
          'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
        ),
      }),
    )
    .output(UpdateEventSourcesConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventSources: t.procedure.output(DescribeEventSourcesConfigResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
