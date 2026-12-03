import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GroupsSchema } from '../components'

export const groupUniqueIdHandler = new Hono()
  .get(
    '/:groupUniqueId',
    sValidator('param', v.object({ groupUniqueId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.picklist(['atom', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:groupUniqueId',
    sValidator('param', v.object({ groupUniqueId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.picklist(['atom', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    sValidator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:groupUniqueId',
    sValidator('param', v.object({ groupUniqueId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.picklist(['atom', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    sValidator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
