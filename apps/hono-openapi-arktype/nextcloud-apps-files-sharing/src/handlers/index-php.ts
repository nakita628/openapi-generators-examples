import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ShareInfoSchema } from '../components'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/s/:token/preview',
    describeRoute({
      operationId: 'public_preview-direct-link',
      summary: 'Get a direct link preview for a shared file',
      tags: ['public_preview'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preview returned',
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '400': {
          description: 'Getting preview is not possible',
          content: { 'application/json': { schema: {} } },
        },
        '403': {
          description: 'Getting preview is not allowed',
          content: { 'application/json': { schema: {} } },
        },
        '404': {
          description: 'Share or preview not found',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/files_sharing/publicpreview/:token',
    describeRoute({
      operationId: 'public_preview-get-preview',
      summary: 'Get a preview for a public share',
      description:
        'For shares pointing to a single file, the file parameter is ignored. For folder shares, file must be the relative path to a file inside the shared folder.',
      tags: ['public_preview'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preview returned',
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '303': {
          description: 'Redirect to the mime icon url if mimeFallback is true',
          headers: { Location: { schema: { type: 'string' } } },
        },
        '400': {
          description: 'Getting preview is not possible',
          content: { 'application/json': { schema: {} } },
        },
        '403': {
          description: 'Getting preview is not allowed',
          content: { 'application/json': { schema: {} } },
        },
        '404': {
          description: 'Share or preview not found',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ token: 'string' })),
    validator(
      'query',
      type({
        'file?': 'string',
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-nc-preview?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/files_sharing/shareinfo',
    describeRoute({
      operationId: 'share_info-info',
      summary: 'Get the info about a share',
      tags: ['share_info'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share info returned',
          content: { 'application/json': { schema: resolver(ShareInfoSchema) } },
        },
        '403': {
          description: 'Getting share info is not allowed',
          content: { 'application/json': { schema: {} } },
        },
        '404': { description: 'Share not found', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator(
      'json',
      type({
        t: type('string').describe('Token of the share'),
        'password?': type('string | null').describe('Password of the share'),
        'dir?': type('string | null').describe('Subdirectory to get info about'),
        'depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum depth to get info about'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
