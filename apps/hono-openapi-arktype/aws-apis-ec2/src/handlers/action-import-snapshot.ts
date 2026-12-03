import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  TagSchema,
  DateTimeSchema,
  ImportSnapshotResultSchema,
  UserBucketSchema,
  ResourceTypeSchema,
} from '../components'

export const actionImportSnapshotHandler = new Hono()
  .get(
    '/#Action=ImportSnapshot',
    describeRoute({
      operationId: 'GET_ImportSnapshot',
      description:
        '<p>Imports a disk into an EBS snapshot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-import-snapshot.html">Importing a disk as a snapshot using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImportSnapshotResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'ClientData?': type({
          'Comment?': type(StringSchema).and(
            type('unknown').describe('A user-defined comment about the disk upload.'),
          ),
          'UploadEnd?': type(DateTimeSchema).and(
            type('unknown').describe('The time that the disk upload ends.'),
          ),
          'UploadSize?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).and(type('unknown').describe('The size of the uploaded disk image, in GiB.')),
          'UploadStart?': type(DateTimeSchema).and(
            type('unknown').describe('The time that the disk upload starts.'),
          ),
        }).describe('Describes the client-specific data.'),
        'ClientToken?': 'string',
        'Description?': 'string',
        'DiskContainer?': type({
          'Description?': type(StringSchema).and(
            type('unknown').describe('The description of the disk image being imported.'),
          ),
          'Format?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The format of the disk image being imported.</p> <p>Valid values: <code>VHD</code> | <code>VMDK</code> | <code>RAW</code> </p>',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL to the Amazon S3-based disk image being imported. It can either be a https URL (https://..) or an Amazon S3 URL (s3://..).',
            ),
          ),
          'UserBucket?': type(UserBucketSchema).and(
            type('unknown').describe('The Amazon S3 bucket for the disk image.'),
          ),
        }).describe('The disk container object for the import snapshot request.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'KmsKeyId?': 'string',
        'RoleName?': 'string',
        'TagSpecification?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ResourceType?': type(ResourceTypeSchema).and(
                  type('unknown').describe('The type of resource to tag on creation.'),
                ),
                'Tags?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(TagSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The tags to apply to the resource.')),
              }).describe(
                "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
              ),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'ImportSnapshot'",
        Version: "'2016-11-15'",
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
    '/#Action=ImportSnapshot',
    describeRoute({
      operationId: 'POST_ImportSnapshot',
      description:
        '<p>Imports a disk into an EBS snapshot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-import-snapshot.html">Importing a disk as a snapshot using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImportSnapshotResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ImportSnapshot'", Version: "'2016-11-15'" })),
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
