import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  TagSchema,
  SnapshotQuotaExceededFaultSchema,
  DBSnapshotAlreadyExistsFaultSchema,
  CreateDBSnapshotResultSchema,
} from '../components'

export const actionCreateDbSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateDBSnapshot',
    describeRoute({
      operationId: 'GET_CreateDBSnapshot',
      description:
        'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '482': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBSnapshotIdentifier: z.string(),
        DBInstanceIdentifier: z.string(),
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
        Action: z.literal('CreateDBSnapshot'),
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
    '/#Action=CreateDBSnapshot',
    describeRoute({
      operationId: 'POST_CreateDBSnapshot',
      description:
        'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '482': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateDBSnapshot'), Version: z.literal('2014-10-31') }),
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
