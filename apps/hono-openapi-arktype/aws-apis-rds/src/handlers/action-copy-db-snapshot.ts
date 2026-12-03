import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  DBSnapshotNotFoundFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  CopyDBSnapshotResultSchema,
  DBSnapshotAlreadyExistsFaultSchema,
  InvalidDBSnapshotStateFaultSchema,
  CustomAvailabilityZoneNotFoundFaultSchema,
} from '../components'

export const actionCopyDbSnapshotHandler = new Hono()
  .get(
    '/#Action=CopyDBSnapshot',
    describeRoute({
      operationId: 'GET_CopyDBSnapshot',
      description:
        '<p>Copies the specified DB snapshot. The source DB snapshot must be in the <code>available</code> state.</p> <p>You can copy a snapshot from one Amazon Web Services Region to another. In that case, the Amazon Web Services Region where you call the <code>CopyDBSnapshot</code> operation is the destination Amazon Web Services Region for the DB snapshot copy.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information about copying snapshots, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html#USER_CopyDBSnapshot">Copying a DB Snapshot</a> in the <i>Amazon RDS User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSnapshotStateFaultSchema) } },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '485': {
          description: 'CustomAvailabilityZoneNotFoundFault',
          content: { 'text/xml': { schema: resolver(CustomAvailabilityZoneNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        SourceDBSnapshotIdentifier: 'string',
        TargetDBSnapshotIdentifier: 'string',
        'KmsKeyId?': 'string',
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'CopyTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PreSignedUrl?': 'string',
        'OptionGroupName?': 'string',
        'TargetCustomAvailabilityZone?': 'string',
        'CopyOptionGroup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'SourceRegion?': 'string',
        Action: "'CopyDBSnapshot'",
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
    '/#Action=CopyDBSnapshot',
    describeRoute({
      operationId: 'POST_CopyDBSnapshot',
      description:
        '<p>Copies the specified DB snapshot. The source DB snapshot must be in the <code>available</code> state.</p> <p>You can copy a snapshot from one Amazon Web Services Region to another. In that case, the Amazon Web Services Region where you call the <code>CopyDBSnapshot</code> operation is the destination Amazon Web Services Region for the DB snapshot copy.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information about copying snapshots, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html#USER_CopyDBSnapshot">Copying a DB Snapshot</a> in the <i>Amazon RDS User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSnapshotStateFaultSchema) } },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '485': {
          description: 'CustomAvailabilityZoneNotFoundFault',
          content: { 'text/xml': { schema: resolver(CustomAvailabilityZoneNotFoundFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CopyDBSnapshot'", Version: "'2014-10-31'" })),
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
