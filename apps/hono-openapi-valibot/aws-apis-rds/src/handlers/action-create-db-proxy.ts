import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBProxyName: v.string(),
        EngineFamily: v.picklist(['MYSQL', 'POSTGRESQL', 'SQLSERVER']),
        Auth: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserAuthConfigSchema),
        ),
        RoleArn: v.string(),
        VpcSubnetIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        RequireTLS: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IdleClientTimeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DebugLogging: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateDBProxy'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('CreateDBProxy'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
