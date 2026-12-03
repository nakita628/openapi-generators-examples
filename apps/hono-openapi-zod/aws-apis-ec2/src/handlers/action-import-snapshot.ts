import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClientData: z
          .object({
            Comment: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A user-defined comment about the disk upload.' }),
              )
              .exactOptional(),
            UploadEnd: z
              .intersection(
                DateTimeSchema,
                z.any().meta({ description: 'The time that the disk upload ends.' }),
              )
              .exactOptional(),
            UploadSize: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.any().meta({ description: 'The size of the uploaded disk image, in GiB.' }),
              )
              .exactOptional(),
            UploadStart: z
              .intersection(
                DateTimeSchema,
                z.any().meta({ description: 'The time that the disk upload starts.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the client-specific data.' })
          .exactOptional(),
        ClientToken: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        DiskContainer: z
          .object({
            Description: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The description of the disk image being imported.' }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The format of the disk image being imported.</p> <p>Valid values: <code>VHD</code> | <code>VMDK</code> | <code>RAW</code> </p>',
                  }),
              )
              .exactOptional(),
            Url: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL to the Amazon S3-based disk image being imported. It can either be a https URL (https://..) or an Amazon S3 URL (s3://..).',
                  }),
              )
              .exactOptional(),
            UserBucket: z
              .intersection(
                UserBucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket for the disk image.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The disk container object for the import snapshot request.' })
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        RoleName: z.string().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('ImportSnapshot'),
        Version: z.literal('2016-11-15'),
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
    validator(
      'query',
      z.object({ Action: z.literal('ImportSnapshot'), Version: z.literal('2016-11-15') }),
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
