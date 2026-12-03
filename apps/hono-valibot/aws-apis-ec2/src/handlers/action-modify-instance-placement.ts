import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionModifyInstancePlacementHandler = new Hono()
  .get(
    '/#Action=ModifyInstancePlacement',
    sValidator(
      'query',
      v.object({
        Affinity: v.optional(v.picklist(['default', 'host'])),
        GroupName: v.optional(v.string()),
        HostId: v.optional(v.string()),
        InstanceId: v.string(),
        Tenancy: v.optional(v.picklist(['dedicated', 'host'])),
        PartitionNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        HostResourceGroupArn: v.optional(v.string()),
        GroupId: v.optional(v.string()),
        Action: v.literal('ModifyInstancePlacement'),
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
    '/#Action=ModifyInstancePlacement',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyInstancePlacement'), Version: v.literal('2016-11-15') }),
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
