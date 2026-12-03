import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CopyFpgaImageResultSchema } from '../components'

export const actionCopyFpgaImageHandler = new Hono()
  .get(
    '/#Action=CopyFpgaImage',
    describeRoute({
      operationId: 'GET_CopyFpgaImage',
      description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyFpgaImageResultSchema) } },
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
        SourceFpgaImageId: v.string(),
        Description: v.optional(v.string()),
        Name: v.optional(v.string()),
        SourceRegion: v.string(),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CopyFpgaImage'),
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
    '/#Action=CopyFpgaImage',
    describeRoute({
      operationId: 'POST_CopyFpgaImage',
      description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyFpgaImageResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CopyFpgaImage'), Version: v.literal('2016-11-15') }),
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
