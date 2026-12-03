import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyInstanceMetadataOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceMetadataOptions',
    sValidator(
      'query',
      z.object({
        InstanceId: z.string(),
        HttpTokens: z.enum(['optional', 'required']).exactOptional(),
        HttpPutResponseHopLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        HttpEndpoint: z.enum(['disabled', 'enabled']).exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        HttpProtocolIpv6: z.enum(['disabled', 'enabled']).exactOptional(),
        InstanceMetadataTags: z.enum(['disabled', 'enabled']).exactOptional(),
        Action: z.literal('ModifyInstanceMetadataOptions'),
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
    '/#Action=ModifyInstanceMetadataOptions',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyInstanceMetadataOptions'),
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
