import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_trashbin/preview',
  describeRoute({
    operationId: 'preview-get-preview',
    summary: 'Get the preview for a file',
    tags: ['preview'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Preview returned',
        content: { '*/*': { schema: resolver(v.file()) } },
      },
      '400': {
        description: 'Getting preview is not possible',
        content: { 'application/json': { schema: {} } },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
      },
      '404': { description: 'Preview not found', content: { 'application/json': { schema: {} } } },
    },
  }),
  validator(
    'query',
    v.object({
      fileId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '-1',
      ),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
