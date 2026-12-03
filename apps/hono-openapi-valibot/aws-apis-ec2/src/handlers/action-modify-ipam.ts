import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddIpamOperatingRegionSchema,
  ModifyIpamResultSchema,
  RemoveIpamOperatingRegionSchema,
} from '../components'

export const actionModifyIpamHandler = new Hono()
  .get(
    '/#Action=ModifyIpam',
    describeRoute({
      operationId: 'GET_ModifyIpam',
      description: 'Modify the configurations of an IPAM. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IpamId: v.string(),
        Description: v.optional(v.string()),
        AddOperatingRegion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddIpamOperatingRegionSchema),
            v.minLength(0),
            v.maxLength(50),
          ),
        ),
        RemoveOperatingRegion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RemoveIpamOperatingRegionSchema),
            v.minLength(0),
            v.maxLength(50),
          ),
        ),
        Action: v.literal('ModifyIpam'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=ModifyIpam',
    describeRoute({
      operationId: 'POST_ModifyIpam',
      description: 'Modify the configurations of an IPAM. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyIpam'), Version: v.literal('2016-11-15') }),
    ),
    validator(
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
