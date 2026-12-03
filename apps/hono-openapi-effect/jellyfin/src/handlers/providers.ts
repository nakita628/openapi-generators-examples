import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LyricDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(LyricDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(LyricDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Lyric not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lyricId: Schema.String }))),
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
          content: {
            'text/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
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
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subtitleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
