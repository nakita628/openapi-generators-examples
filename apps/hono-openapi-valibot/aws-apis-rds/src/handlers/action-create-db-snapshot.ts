import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBSnapshotIdentifier: v.string(),
        DBInstanceIdentifier: v.string(),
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
        Action: v.literal('CreateDBSnapshot'),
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
      v.object({ Action: v.literal('CreateDBSnapshot'), Version: v.literal('2014-10-31') }),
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
