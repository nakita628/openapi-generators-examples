import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeTableResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataDescribeTableRouter = t.router({
  postXAmzTargetRedshiftDataDescribeTable: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ClusterIdentifier?': type(LocationSchema).and(
          type('unknown').describe(
            'The cluster identifier. This parameter is required when connecting to a cluster and authenticating using either Secrets Manager or temporary credentials. ',
          ),
        ),
        'ConnectedDatabase?': type(StringSchema).and(
          type('unknown').describe(
            'A database name. The connected database is specified when you connect with your authentication credentials. ',
          ),
        ),
        Database: type(StringSchema).and(
          type('unknown').describe(
            'The name of the database that contains the tables to be described. If <code>ConnectedDatabase</code> is not specified, this is also the database to connect to with your authentication credentials.',
          ),
        ),
        'DbUser?': type(StringSchema).and(
          type('unknown').describe(
            'The database user name. This parameter is required when connecting to a cluster as a database user and authenticating using temporary credentials. ',
          ),
        ),
        'Schema?': type(StringSchema).and(
          type('unknown').describe(
            'The schema that contains the table. If no schema is specified, then matching tables for all schemas are returned. ',
          ),
        ),
        'SecretArn?': type(SecretArnSchema).and(
          type('unknown').describe(
            'The name or ARN of the secret that enables access to the database. This parameter is required when authenticating using Secrets Manager. ',
          ),
        ),
        'Table?': type(StringSchema).and(
          type('unknown').describe(
            'The table name. If no table is specified, then all tables for all matching schemas are returned. If no table and no schema is specified, then all tables for all schemas in the database are returned',
          ),
        ),
        'WorkgroupName?': type(WorkgroupNameStringSchema).and(
          type('unknown').describe(
            'The serverless workgroup name or Amazon Resource Name (ARN). This parameter is required when connecting to a serverless workgroup and authenticating using either Secrets Manager or temporary credentials.',
          ),
        ),
      }),
    )
    .output(DescribeTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
