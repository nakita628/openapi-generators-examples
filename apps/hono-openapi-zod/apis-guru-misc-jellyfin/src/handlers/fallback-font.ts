import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FontFileSchema } from '../components'

export const fallbackFontHandler = new Hono()
  .get(
    '/FallbackFont/Fonts',
    describeRoute({
      operationId: 'GetFallbackFontList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(FontFileSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(FontFileSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(FontFileSchema)) },
          },
          description: 'Information retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of available fallback font files.',
      tags: ['Subtitle'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FallbackFont/Fonts/:name',
    describeRoute({
      operationId: 'GetFallbackFont',
      responses: {
        '200': {
          content: { 'font/*': { schema: resolver(z.file()) } },
          description: 'Fallback font file retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a fallback font file.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        name: z.string().meta({ description: 'The name of the fallback font file to get.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
