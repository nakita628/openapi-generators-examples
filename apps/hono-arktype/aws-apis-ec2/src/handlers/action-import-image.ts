import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'Architecture?': 'string',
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
        'DiskContainer?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ImageDiskContainerSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Hypervisor?': 'string',
        'KmsKeyId?': 'string',
        'LicenseType?': 'string',
        'Platform?': 'string',
        'RoleName?': 'string',
        'LicenseSpecifications?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ImportImageLicenseConfigurationRequestSchema).and('unknown')).array(),
        ),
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
        'UsageOperation?': 'string',
        'BootMode?': "'legacy-bios' | 'uefi' | 'uefi-preferred'",
        Action: "'ImportImage'",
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
    '/#Action=ImportImage',
    sValidator('query', type({ Action: "'ImportImage'", Version: "'2016-11-15'" })),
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
