import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DryRun: z.stringbool().exactOptional(),
        SourceFpgaImageId: z.string(),
        Description: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        SourceRegion: z.string(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CopyFpgaImage'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
      z.object({ Action: z.literal('CopyFpgaImage'), Version: z.literal('2016-11-15') }),
    ),
    validator(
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
