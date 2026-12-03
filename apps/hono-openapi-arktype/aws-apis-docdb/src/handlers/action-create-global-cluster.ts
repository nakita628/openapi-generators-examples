import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'SourceDBClusterIdentifier?': 'string',
        'Engine?': 'string',
        'EngineVersion?': 'string',
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DatabaseName?': 'string',
        'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateGlobalCluster'",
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
    validator('query', type({ Action: "'CreateGlobalCluster'", Version: "'2014-10-31'" })),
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
