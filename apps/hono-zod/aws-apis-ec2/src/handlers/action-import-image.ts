import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StringSchema,
  TagSchema,
  DateTimeSchema,
  ImageDiskContainerSchema,
  ImportImageLicenseConfigurationRequestSchema,
  ResourceTypeSchema,
} from '../components'

export const actionImportImageHandler = new Hono()
  .get(
    '/#Action=ImportImage',
    sValidator(
      'query',
      z.object({
        Architecture: z.string().exactOptional(),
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
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ImageDiskContainerSchema, z.any())),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        Hypervisor: z.string().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        LicenseType: z.string().exactOptional(),
        Platform: z.string().exactOptional(),
        RoleName: z.string().exactOptional(),
        LicenseSpecifications: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ImportImageLicenseConfigurationRequestSchema, z.any())),
          )
          .exactOptional(),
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
        UsageOperation: z.string().exactOptional(),
        BootMode: z.enum(['legacy-bios', 'uefi', 'uefi-preferred']).exactOptional(),
        Action: z.literal('ImportImage'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    '/#Action=ImportImage',
    sValidator(
      'query',
      z.object({ Action: z.literal('ImportImage'), Version: z.literal('2016-11-15') }),
    ),
    sValidator(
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
