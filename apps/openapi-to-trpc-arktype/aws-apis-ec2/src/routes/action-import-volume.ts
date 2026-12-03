import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DiskImageFormatSchema, ImportManifestUrlSchema, LongSchema } from '../components'

const t = initTRPC.create()

export const ActionImportVolumeRouter = t.router({
  getActionImportVolume: t.procedure
    .input(
      type({
        AvailabilityZone: 'string',
        'Description?': 'string',
        'DryRun?': 'boolean',
        Image: type({
          Bytes: type(LongSchema).and(
            type('unknown').describe('The size of the disk image, in GiB.'),
          ),
          Format: type(DiskImageFormatSchema).and(
            type('unknown').describe('The disk image format.'),
          ),
          ImportManifestUrl: type(ImportManifestUrlSchema).and(
            type('unknown').describe(
              '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
            ),
          ),
        }).describe('Describes a disk image.'),
        Volume: type({
          Size: type(LongSchema).and(type('unknown').describe('The size of the volume, in GiB.')),
        }).describe('Describes an EBS volume.'),
        Action: "'ImportVolume'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportVolume: t.procedure
    .input(type({ Action: "'ImportVolume'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
