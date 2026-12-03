import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { '*/*': { schema: resolver(z.file()) } },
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
    validator('param', z.object({ token: z.string() })),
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
          content: { '*/*': { schema: resolver(z.file()) } },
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
    validator('param', z.object({ token: z.string() })),
    validator(
      'query',
      z.object({
        file: z.string().default('').exactOptional(),
        x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nc-preview': z.string().exactOptional() })),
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
      z.object({
        t: z.string().meta({ description: 'Token of the share' }),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Password of the share' })
          .exactOptional(),
        dir: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Subdirectory to get info about' })
          .exactOptional(),
        depth: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Maximum depth to get info about' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
