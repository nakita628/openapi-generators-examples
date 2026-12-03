import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeApplicableIndividualAssessmentsResponseSchema,
  MigrationTypeValueSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'ReplicationTaskArn?': type(StringSchema).and(
          type('unknown').describe(
            'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
          ),
        ),
        'ReplicationInstanceArn?': type(StringSchema).and(
          type('unknown').describe(
            'ARN of a replication instance on which you want to base the default list of individual assessments.',
          ),
        ),
        'SourceEngineName?': type(StringSchema).and(
          type('unknown').describe(
            'Name of a database engine that the specified replication instance supports as a source.',
          ),
        ),
        'TargetEngineName?': type(StringSchema).and(
          type('unknown').describe(
            'Name of a database engine that the specified replication instance supports as a target.',
          ),
        ),
        'MigrationType?': type(MigrationTypeValueSchema).and(
          type('unknown').describe(
            'Name of the migration type that each provided individual assessment must support.',
          ),
        ),
      }),
    )
    .output(DescribeApplicableIndividualAssessmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
