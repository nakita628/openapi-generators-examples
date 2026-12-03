import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagSpecificationSchema,
  StringSchema,
  ContainerFormatSchema,
  DiskImageFormatSchema,
} from '../components'

export const actionCreateInstanceExportTaskHandler = new Hono()
  .get(
    '/#Action=CreateInstanceExportTask',
    tbValidator(
      'query',
      Type.Object({
        Description: Type.Optional(Type.String()),
        ExportToS3: Type.Object(
          {
            ContainerFormat: Type.Optional(
              Type.Intersect([
                ContainerFormatSchema,
                Type.Any({
                  description:
                    'The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is exported.',
                }),
              ]),
            ),
            DiskImageFormat: Type.Optional(
              Type.Intersect([
                DiskImageFormatSchema,
                Type.Any({ description: 'The format for the exported image.' }),
              ]),
            ),
            S3Bucket: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The Amazon S3 bucket for the destination image. The destination bucket must exist and have an access control list (ACL) attached that specifies the Region-specific canonical account ID for the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.',
                }),
              ]),
            ),
            S3Prefix: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    "The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix + exportTaskId + '.' + diskImageFormat.",
                }),
              ]),
            ),
          },
          { description: 'Describes an export instance task.' },
        ),
        InstanceId: Type.String(),
        TargetEnvironment: Type.Union([
          Type.Literal('citrix'),
          Type.Literal('vmware'),
          Type.Literal('microsoft'),
        ]),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('CreateInstanceExportTask'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateInstanceExportTask',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateInstanceExportTask'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
