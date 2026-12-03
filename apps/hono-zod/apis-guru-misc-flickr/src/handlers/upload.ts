import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uploadHandler = new Hono().post(
  '/upload',
  sValidator(
    'form',
    z.object({
      api_key: z.string(),
      content_type: z.enum(['1', '2', '3']).exactOptional(),
      description: z.string().exactOptional(),
      hidden: z.enum(['1', '2']).exactOptional(),
      is_family: z.enum(['0', '1']).exactOptional(),
      is_friend: z.enum(['0', '1']).exactOptional(),
      is_public: z.enum(['0', '1']).exactOptional(),
      photo: z.file(),
      safety_level: z.enum(['1', '2', '3']).exactOptional(),
      tags: z.string().exactOptional(),
      title: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
