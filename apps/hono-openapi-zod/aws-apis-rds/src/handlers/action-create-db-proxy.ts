import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  StringSchema,
  InvalidSubnetSchema,
  CreateDBProxyResponseSchema,
  UserAuthConfigSchema,
  DBProxyAlreadyExistsFaultSchema,
  DBProxyQuotaExceededFaultSchema,
} from '../components'

export const actionCreateDbProxyHandler = new Hono()
  .get(
    '/#Action=CreateDBProxy',
    describeRoute({
      operationId: 'GET_CreateDBProxy',
      description: 'Creates a new DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBProxyResponseSchema) } },
        },
        '480': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '481': {
          description: 'DBProxyAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'DBProxyQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBProxyQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBProxyName: z.string(),
        EngineFamily: z.enum(['MYSQL', 'POSTGRESQL', 'SQLSERVER']),
        Auth: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserAuthConfigSchema),
        ),
        RoleArn: z.string(),
        VpcSubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        RequireTLS: z.stringbool().exactOptional(),
        IdleClientTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DebugLogging: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateDBProxy',
    describeRoute({
      operationId: 'POST_CreateDBProxy',
      description: 'Creates a new DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBProxyResponseSchema) } },
        },
        '480': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '481': {
          description: 'DBProxyAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'DBProxyQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBProxyQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateDBProxy'), Version: z.literal('2014-10-31') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
