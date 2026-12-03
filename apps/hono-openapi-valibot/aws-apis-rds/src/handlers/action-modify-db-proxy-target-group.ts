import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBProxyNotFoundFaultSchema,
  DBProxyTargetGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBProxyStateFaultSchema,
  ModifyDBProxyTargetGroupResponseSchema,
} from '../components'

export const actionModifyDbProxyTargetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyTargetGroup',
    describeRoute({
      operationId: 'GET_ModifyDBProxyTargetGroup',
      description: 'Modifies the properties of a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBProxyTargetGroupResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TargetGroupName: v.string(),
        DBProxyName: v.string(),
        ConnectionPoolConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxConnectionsPercent: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum size of the connection pool for each target in a target group. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group.</p> <p>If you specify <code>MaxIdleConnectionsPercent</code>, then you must also include a value for this parameter.</p> <p>Default: 10 for RDS for Microsoft SQL Server, and 100 for all other engines</p> <p>Constraints: Must be between 1 and 100.</p>',
                    ),
                  ),
                ]),
                MaxIdleConnectionsPercent: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>Controls how actively the proxy closes idle database connections in the connection pool. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group. With a high value, the proxy leaves a high percentage of idle database connections open. A low value causes the proxy to close more idle connections and return them to the database.</p> <p>If you specify this parameter, then you must also include a value for <code>MaxConnectionsPercent</code>.</p> <p>Default: The default value is half of the value of <code>MaxConnectionsPercent</code>. For example, if <code>MaxConnectionsPercent</code> is 80, then the default value of <code>MaxIdleConnectionsPercent</code> is 40. If the value of <code>MaxConnectionsPercent</code> isn't specified, then for SQL Server, <code>MaxIdleConnectionsPercent</code> is 5, and for all other engines, the default is 50.</p> <p>Constraints: Must be between 0 and the value of <code>MaxConnectionsPercent</code>.</p>",
                    ),
                  ),
                ]),
                ConnectionBorrowTimeout: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The number of seconds for a proxy to wait for a connection to become available in the connection pool. Only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions.</p> <p>Default: 120</p> <p>Constraints: between 1 and 3600, or 0 representing unlimited</p>',
                    ),
                  ),
                ]),
                SessionPinningFilters: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(StringSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection. Including an item in the list exempts that class of SQL operations from the pinning behavior.</p> <p>Default: no session pinning filters</p>',
                    ),
                  ),
                ]),
                InitQuery: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>One or more SQL statements for the proxy to run when opening each new database connection. Typically used with <code>SET</code> statements to make sure that each connection has identical settings such as time zone and character set. For multiple statements, use semicolons as the separator. You can also include multiple variables in a single <code>SET</code> statement, such as <code>SET x=1, y=2</code>.</p> <p>Default: no initialization query</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTargetGroup</code>.',
            ),
          ),
        ),
        NewName: v.optional(v.string()),
        Action: v.literal('ModifyDBProxyTargetGroup'),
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
    '/#Action=ModifyDBProxyTargetGroup',
    describeRoute({
      operationId: 'POST_ModifyDBProxyTargetGroup',
      description: 'Modifies the properties of a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBProxyTargetGroupResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyDBProxyTargetGroup'), Version: v.literal('2014-10-31') }),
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
