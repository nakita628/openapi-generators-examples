import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionModifyInstanceMetadataOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceMetadataOptions',
    sValidator(
      'query',
      v.object({
        InstanceId: v.string(),
        HttpTokens: v.optional(v.picklist(['optional', 'required'])),
        HttpPutResponseHopLimit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        HttpEndpoint: v.optional(v.picklist(['disabled', 'enabled'])),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        HttpProtocolIpv6: v.optional(v.picklist(['disabled', 'enabled'])),
        InstanceMetadataTags: v.optional(v.picklist(['disabled', 'enabled'])),
        Action: v.literal('ModifyInstanceMetadataOptions'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyInstanceMetadataOptions',
    sValidator(
      'query',
      v.object({
        Action: v.literal('ModifyInstanceMetadataOptions'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
