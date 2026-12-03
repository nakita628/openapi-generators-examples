import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  CreateGlobalClusterResultSchema,
  GlobalClusterAlreadyExistsFaultSchema,
  GlobalClusterQuotaExceededFaultSchema,
} from '../components'

export const actionCreateGlobalClusterHandler = new Hono()
  .get(
    '/#Action=CreateGlobalCluster',
    describeRoute({
      operationId: 'GET_CreateGlobalCluster',
      description:
        '<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateGlobalClusterResultSchema) } },
        },
        '480': {
          description: 'GlobalClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'GlobalClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '483': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        SourceDBClusterIdentifier: v.optional(v.string()),
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DatabaseName: v.optional(v.string()),
        StorageEncrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateGlobalCluster'),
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
    '/#Action=CreateGlobalCluster',
    describeRoute({
      operationId: 'POST_CreateGlobalCluster',
      description:
        '<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateGlobalClusterResultSchema) } },
        },
        '480': {
          description: 'GlobalClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'GlobalClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '483': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateGlobalCluster'), Version: v.literal('2014-10-31') }),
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
