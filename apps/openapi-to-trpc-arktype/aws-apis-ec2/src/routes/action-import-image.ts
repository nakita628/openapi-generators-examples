import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateTimeSchema,
  DoubleSchema,
  ImageDiskContainerSchema,
  ImportImageLicenseConfigurationRequestSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionImportImageRouter = t.router({
  getActionImportImage: t.procedure
    .input(
      type({
        'Architecture?': 'string',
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
        'DiskContainer?': type(type(ImageDiskContainerSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'Encrypted?': 'boolean',
        'Hypervisor?': 'string',
        'KmsKeyId?': 'string',
        'LicenseType?': 'string',
        'Platform?': 'string',
        'RoleName?': 'string',
        'LicenseSpecifications?': type(
          type(ImportImageLicenseConfigurationRequestSchema).and('unknown'),
        ).array(),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'UsageOperation?': 'string',
        'BootMode?': "'legacy-bios' | 'uefi' | 'uefi-preferred'",
        Action: "'ImportImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportImage: t.procedure
    .input(type({ Action: "'ImportImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
