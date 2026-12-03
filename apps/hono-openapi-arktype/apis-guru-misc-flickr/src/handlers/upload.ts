import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const uploadHandler = new Hono().post(
  '/upload',
  describeRoute({
    description: 'Uploads a new photo to Flickr',
    operationId: 'uploadPhoto',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: 'OK' },
    },
    tags: ['Public'],
  }),
  validator(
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
