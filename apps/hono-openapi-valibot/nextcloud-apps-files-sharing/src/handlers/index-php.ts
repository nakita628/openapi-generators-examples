import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { '*/*': { schema: resolver(v.file()) } },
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
    validator('param', v.object({ token: v.string() })),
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
          content: { '*/*': { schema: resolver(v.file()) } },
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'query',
      v.object({
        file: v.optional(v.string(), ''),
        x: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '32',
        ),
        y: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '32',
        ),
        a: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        mimeFallback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-nc-preview': v.string() }))),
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
      v.object({
        t: v.pipe(v.string(), v.description('Token of the share')),
        password: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Password of the share'),
        ),
        dir: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Subdirectory to get info about'),
        ),
        depth: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            -1n,
          ),
          v.description('Maximum depth to get info about'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
