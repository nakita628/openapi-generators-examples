import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RequestIpamResourceTagSchema, TagSchema, ResourceTypeSchema } from '../components'

export const actionCreateIpamPoolHandler = new Hono()
  .get(
    '/#Action=CreateIpamPool',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        IpamScopeId: z.string(),
        Locale: z.string().exactOptional(),
        SourceIpamPoolId: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        AddressFamily: z.enum(['ipv4', 'ipv6']),
        AutoImport: z.stringbool().exactOptional(),
        PubliclyAdvertisable: z.stringbool().exactOptional(),
        AllocationMinNetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(128),
          )
          .exactOptional(),
        AllocationMaxNetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(128),
          )
          .exactOptional(),
        AllocationDefaultNetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(128),
          )
          .exactOptional(),
        AllocationResourceTag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RequestIpamResourceTagSchema, z.any())),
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
        ClientToken: z.string().exactOptional(),
        AwsService: z.literal('ec2').exactOptional(),
        PublicIpSource: z.enum(['amazon', 'byoip']).exactOptional(),
        Action: z.literal('CreateIpamPool'),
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
    '/#Action=CreateIpamPool',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateIpamPool'), Version: z.literal('2016-11-15') }),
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
