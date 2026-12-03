import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const uploadHandler = new Hono().post(
  '/upload',
  describeRoute({
    description: 'Uploads a new photo to Flickr',
    operationId: 'uploadPhoto',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'form',
    v.object({
      api_key: v.string(),
      content_type: v.optional(v.picklist(['1', '2', '3'])),
      description: v.optional(v.string()),
      hidden: v.optional(v.picklist(['1', '2'])),
      is_family: v.optional(v.picklist(['0', '1'])),
      is_friend: v.optional(v.picklist(['0', '1'])),
      is_public: v.optional(v.picklist(['0', '1'])),
      photo: v.file(),
      safety_level: v.optional(v.picklist(['1', '2', '3'])),
      tags: v.optional(v.string()),
      title: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
