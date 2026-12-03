import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const resourceRouter = t.router({
  postResourceScan: t.procedure
    .input(
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
          ),
        resourceArn: type('string')
          .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .describe('The ARN of the resource to scan.'),
        'resourceOwnerAccount?': type('string').describe(
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
