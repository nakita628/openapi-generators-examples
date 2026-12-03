import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LyricDtoSchema, ProblemDetailsSchema } from '../components'

export const providersHandler = new Hono()
  .get(
    '/Providers/Lyrics/:lyricId',
    describeRoute({
      tags: ['Lyric'],
      summary: 'Gets the remote lyrics.',
      operationId: 'GetRemoteLyrics',
      responses: {
        '200': {
          description: 'File returned.',
          content: {
            'application/json': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(LyricDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Lyric not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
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
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', v.object({ lyricId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    describeRoute({
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      operationId: 'GetRemoteSubtitles',
      responses: {
        '200': {
          description: 'File returned.',
          content: { 'text/*': { schema: resolver(v.file()) } },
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
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', v.object({ subtitleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
