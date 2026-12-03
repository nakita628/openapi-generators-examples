import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  ContainerFormatSchema,
  DiskImageFormatSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateInstanceExportTaskHandler = new Hono()
  .get(
    '/#Action=CreateInstanceExportTask',
    sValidator(
      'query',
      type({
        'Description?': 'string',
        ExportToS3: type({
          'ContainerFormat?': type(ContainerFormatSchema).and(
            type('unknown').describe(
              'The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is exported.',
            ),
          ),
          'DiskImageFormat?': type(DiskImageFormatSchema).and(
            type('unknown').describe('The format for the exported image.'),
          ),
          'S3Bucket?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon S3 bucket for the destination image. The destination bucket must exist and have an access control list (ACL) attached that specifies the Region-specific canonical account ID for the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.',
            ),
          ),
          'S3Prefix?': type(StringSchema).and(
            type('unknown').describe(
              "The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix + exportTaskId + '.' + diskImageFormat.",
            ),
          ),
        }).describe('Describes an export instance task.'),
        InstanceId: 'string',
        TargetEnvironment: "'citrix' | 'vmware' | 'microsoft'",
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
        Action: "'CreateInstanceExportTask'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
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
    '/#Action=CreateInstanceExportTask',
    sValidator('query', type({ Action: "'CreateInstanceExportTask'", Version: "'2016-11-15'" })),
    sValidator(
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
