import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListSchemasResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataListSchemasRouter = t.router({
  postXAmzTargetRedshiftDataListSchemas: t.procedure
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
            'The name of the database that contains the schemas to list. If <code>ConnectedDatabase</code> is not specified, this is also the database to connect to with your authentication credentials.',
          ),
        ),
        'DbUser?': type(StringSchema).and(
          type('unknown').describe(
            'The database user name. This parameter is required when connecting to a cluster as a database user and authenticating using temporary credentials. ',
          ),
        ),
        'SchemaPattern?': type(StringSchema).and(
          type('unknown').describe(
            'A pattern to filter results by schema name. Within a schema pattern, "%" means match any substring of 0 or more characters and "_" means match any one character. Only schema name entries matching the search pattern are returned. ',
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
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
