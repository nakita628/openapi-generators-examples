import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FontFileSchema } from '../components'

export const fallbackFontHandler = new Hono()
  .get(
    '/FallbackFont/Fonts',
    describeRoute({
      tags: ['Subtitle'],
      summary: 'Gets a list of available fallback font files.',
      operationId: 'GetFallbackFontList',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(type(FontFileSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(FontFileSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(FontFileSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FallbackFont/Fonts/:name',
    describeRoute({
      tags: ['Subtitle'],
      summary: 'Gets a fallback font file.',
      operationId: 'GetFallbackFont',
      responses: {
        '200': {
          description: 'Fallback font file retrieved.',
          content: { 'font/*': { schema: resolver(type('File')) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
