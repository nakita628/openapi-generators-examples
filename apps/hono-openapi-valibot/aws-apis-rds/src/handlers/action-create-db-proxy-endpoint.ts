import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  DBProxyNotFoundFaultSchema,
  StringSchema,
  InvalidSubnetSchema,
  CreateDBProxyEndpointResponseSchema,
  DBProxyEndpointAlreadyExistsFaultSchema,
  DBProxyEndpointQuotaExceededFaultSchema,
  InvalidDBProxyStateFaultSchema,
} from '../components'

export const actionCreateDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=CreateDBProxyEndpoint',
    describeRoute({
      operationId: 'GET_CreateDBProxyEndpoint',
      description:
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBProxyEndpointResponseSchema) } },
        },
        '480': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '481': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'DBProxyEndpointQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBProxyName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        DBProxyEndpointName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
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
        TargetRole: v.optional(v.picklist(['READ_WRITE', 'READ_ONLY'])),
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
        Action: v.literal('CreateDBProxyEndpoint'),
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
    '/#Action=CreateDBProxyEndpoint',
    describeRoute({
      operationId: 'POST_CreateDBProxyEndpoint',
      description:
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBProxyEndpointResponseSchema) } },
        },
        '480': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '481': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'DBProxyEndpointQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateDBProxyEndpoint'), Version: v.literal('2014-10-31') }),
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
