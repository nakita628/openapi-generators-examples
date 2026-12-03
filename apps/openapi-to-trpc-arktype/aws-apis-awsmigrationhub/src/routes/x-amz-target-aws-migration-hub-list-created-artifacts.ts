import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListCreatedArtifactsResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListCreatedArtifactsRouter = t.router({
  postXAmzTargetAWSMigrationHubListCreatedArtifacts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
          type('unknown').describe('The name of the ProgressUpdateStream. '),
        ),
        MigrationTaskName: type(MigrationTaskNameSchema).and(
          type('unknown').describe(
            'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
          ),
        ),
      }),
    )
    .output(ListCreatedArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
