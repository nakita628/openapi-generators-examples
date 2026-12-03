import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateTimeSchema,
  DoubleSchema,
  StringSchema,
  TagSpecificationSchema,
  UserBucketSchema,
} from '../components'

const t = initTRPC.create()

export const ActionImportSnapshotRouter = t.router({
  getActionImportSnapshot: t.procedure
    .input(
      type({
        'ClientData?': type({
          'Comment?': type(StringSchema).and(
            type('unknown').describe('A user-defined comment about the disk upload.'),
          ),
          'UploadEnd?': type(DateTimeSchema).and(
            type('unknown').describe('The time that the disk upload ends.'),
          ),
          'UploadSize?': type(DoubleSchema).and(
            type('unknown').describe('The size of the uploaded disk image, in GiB.'),
          ),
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
        'DryRun?': 'boolean',
        'Encrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'RoleName?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'ImportSnapshot'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportSnapshot: t.procedure
    .input(type({ Action: "'ImportSnapshot'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
