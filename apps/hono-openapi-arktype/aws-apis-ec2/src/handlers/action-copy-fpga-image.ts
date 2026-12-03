import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        SourceFpgaImageId: 'string',
        'Description?': 'string',
        'Name?': 'string',
        SourceRegion: 'string',
        'ClientToken?': 'string',
        Action: "'CopyFpgaImage'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
    validator('query', type({ Action: "'CopyFpgaImage'", Version: "'2016-11-15'" })),
    validator(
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
