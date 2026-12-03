import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  ServiceUnavailableErrorSchema,
  ExecuteSqlResponseSchema,
} from '../components'

export const executeSqlHandler = new Hono().post(
  '/ExecuteSql',
  describeRoute({
    deprecated: true,
    operationId: 'ExecuteSql',
    description:
      '<p>Runs one or more SQL statements.</p> <note> <p>This operation is deprecated. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExecuteSqlResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerErrorException',
        content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
      },
      '483': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '484': {
        description: 'ServiceUnavailableError',
        content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      dbClusterOrInstanceArn: z
        .string()
        .min(11)
        .max(100)
        .meta({ description: 'The ARN of the Aurora Serverless DB cluster.' }),
      awsSecretStoreArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        }),
      sqlStatements: z
        .string()
        .min(0)
        .max(65536)
        .meta({
          description:
            '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
        }),
      database: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'The name of the database.' })
        .exactOptional(),
      schema: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'The name of the database schema.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
