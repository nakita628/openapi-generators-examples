import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  IdSchema,
  EmojiSchema,
  DataCreateEmojiSchema,
  DataEditEmojiSchema,
} from '../components'

export const customHandler = new Hono()
  .get(
    '/custom/emoji/:emoji_id',
    describeRoute({
      tags: ['Emojis'],
      summary: 'Fetch Emoji',
      description: 'Fetch an emoji by its id.',
      operationId: 'emoji_fetch_fetch_emoji',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmojiSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom/emoji/:emoji_id',
    describeRoute({
      tags: ['Emojis'],
      summary: 'Create New Emoji',
      description: 'Create an emoji by its Autumn upload id.',
      operationId: 'emoji_create_create_emoji',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmojiSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataCreateEmojiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom/emoji/:emoji_id',
    describeRoute({
      tags: ['Emojis'],
      summary: 'Delete Emoji',
      description: 'Delete an emoji by its id.',
      operationId: 'emoji_delete_delete_emoji',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom/emoji/:emoji_id',
    describeRoute({
      tags: ['Emojis'],
      summary: 'Edit Emoji',
      description: 'Edit an emoji by its id.',
      operationId: 'emoji_edit_edit_emoji',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmojiSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataEditEmojiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
