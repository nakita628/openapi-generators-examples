import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FontFileSchema } from '../components'

export const fallbackFontHandler = new Hono()
  .get(
    '/FallbackFont/Fonts',
    describeRoute({
      operationId: 'GetFallbackFontList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(FontFileSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(FontFileSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(FontFileSchema).array()),
            },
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
          content: { 'font/*': { schema: resolver(type('File')) } },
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
      type({ name: type('string').describe('The name of the fallback font file to get.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
