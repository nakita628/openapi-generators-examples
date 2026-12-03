import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GroupsSchema } from '../components'

export const groupUniqueIdHandler = new Hono()
  .get(
    '/:groupUniqueId',
    sValidator('param', z.object({ groupUniqueId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:groupUniqueId',
    sValidator('param', z.object({ groupUniqueId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:groupUniqueId',
    sValidator('param', z.object({ groupUniqueId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
