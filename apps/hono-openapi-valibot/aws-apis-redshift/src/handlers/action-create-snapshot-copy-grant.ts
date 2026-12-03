import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DependentServiceRequestThrottlingFaultSchema,
  LimitExceededFaultSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateSnapshotCopyGrantResultSchema,
  SnapshotCopyGrantAlreadyExistsFaultSchema,
  SnapshotCopyGrantQuotaExceededFaultSchema,
} from '../components'

export const actionCreateSnapshotCopyGrantHandler = new Hono()
  .get(
    '/#Action=CreateSnapshotCopyGrant',
    describeRoute({
      operationId: 'GET_CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateSnapshotCopyGrantResultSchema) } },
        },
        '480': {
          description: 'SnapshotCopyGrantAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyGrantQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '483': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '484': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '485': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SnapshotCopyGrantName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateSnapshotCopyGrant'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=CreateSnapshotCopyGrant',
    describeRoute({
      operationId: 'POST_CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateSnapshotCopyGrantResultSchema) } },
        },
        '480': {
          description: 'SnapshotCopyGrantAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyGrantQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '483': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '484': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '485': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateSnapshotCopyGrant'), Version: v.literal('2012-12-01') }),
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
