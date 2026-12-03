import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBProxyName: 'string',
        EngineFamily: "'MYSQL' | 'POSTGRESQL' | 'SQLSERVER'",
        Auth: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserAuthConfigSchema).array(),
        ),
        RoleArn: 'string',
        VpcSubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'RequireTLS?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IdleClientTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DebugLogging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateDBProxy'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'CreateDBProxy'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
