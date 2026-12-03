import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DBProxyName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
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
        TargetRole: z.enum(['READ_WRITE', 'READ_ONLY']).exactOptional(),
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
        Action: z.literal('CreateDBProxyEndpoint'),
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
      z.object({ Action: z.literal('CreateDBProxyEndpoint'), Version: z.literal('2014-10-31') }),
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
