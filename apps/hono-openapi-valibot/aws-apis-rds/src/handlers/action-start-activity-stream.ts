import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  StartActivityStreamResponseSchema,
} from '../components'

export const actionStartActivityStreamHandler = new Hono()
  .get(
    '/#Action=StartActivityStream',
    describeRoute({
      operationId: 'GET_StartActivityStream',
      description:
        'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartActivityStreamResponseSchema) } },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '485': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ResourceArn: v.string(),
        Mode: v.picklist(['sync', 'async']),
        KmsKeyId: v.string(),
        ApplyImmediately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineNativeAuditFieldsIncluded: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('StartActivityStream'),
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
    '/#Action=StartActivityStream',
    describeRoute({
      operationId: 'POST_StartActivityStream',
      description:
        'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartActivityStreamResponseSchema) } },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '485': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('StartActivityStream'), Version: v.literal('2014-10-31') }),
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
