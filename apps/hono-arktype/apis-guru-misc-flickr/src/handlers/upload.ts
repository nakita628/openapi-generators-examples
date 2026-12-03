import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uploadHandler = new Hono().post(
  '/upload',
  sValidator(
    'form',
    type({
      api_key: 'string',
      'content_type?': "'1' | '2' | '3'",
      'description?': 'string',
      'hidden?': "'1' | '2'",
      'is_family?': "'0' | '1'",
      'is_friend?': "'0' | '1'",
      'is_public?': "'0' | '1'",
      photo: 'File',
      'safety_level?': "'1' | '2' | '3'",
      'tags?': 'string',
      'title?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
