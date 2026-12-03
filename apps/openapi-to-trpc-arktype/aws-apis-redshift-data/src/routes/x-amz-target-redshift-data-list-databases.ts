import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListDatabasesResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataListDatabasesRouter = t.router({
  postXAmzTargetRedshiftDataListDatabases: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ClusterIdentifier?': type(LocationSchema).and(
          type('unknown').describe(
            'The cluster identifier. This parameter is required when connecting to a cluster and authenticating using either Secrets Manager or temporary credentials. ',
          ),
        ),
        Database: type(StringSchema).and(
          type('unknown').describe(
            'The name of the database. This parameter is required when authenticating using either Secrets Manager or temporary credentials. ',
          ),
        ),
        'DbUser?': type(StringSchema).and(
          type('unknown').describe(
            'The database user name. This parameter is required when connecting to a cluster as a database user and authenticating using temporary credentials. ',
          ),
        ),
        'SecretArn?': type(SecretArnSchema).and(
          type('unknown').describe(
            'The name or ARN of the secret that enables access to the database. This parameter is required when authenticating using Secrets Manager. ',
          ),
        ),
        'WorkgroupName?': type(WorkgroupNameStringSchema).and(
          type('unknown').describe(
            'The serverless workgroup name or Amazon Resource Name (ARN). This parameter is required when connecting to a serverless workgroup and authenticating using either Secrets Manager or temporary credentials.',
          ),
        ),
      }),
    )
    .output(ListDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
