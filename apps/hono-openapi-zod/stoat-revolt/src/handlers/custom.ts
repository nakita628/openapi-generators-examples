import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(EmojiSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ emoji_id: IdSchema })),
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
          content: { 'application/json': { schema: resolver(EmojiSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', z.object({ emoji_id: z.string() })),
    validator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    validator('json', DataCreateEmojiSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', z.object({ emoji_id: IdSchema })),
    validator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(EmojiSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', z.object({ emoji_id: IdSchema })),
    validator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    validator('json', DataEditEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
