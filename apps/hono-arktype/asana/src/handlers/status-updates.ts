import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StatusUpdateRequestSchema } from '../components'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates/:status_update_gid',
    sValidator('param', type({ status_update_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'author',
              'author.name',
              'created_at',
              'created_by',
              'created_by.name',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_text',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'modified_at',
              'num_hearts',
              'num_likes',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'reaction_summary',
              'reaction_summary.count',
              'reaction_summary.emoji_base',
              'reaction_summary.reacted',
              'reaction_summary.variant',
              'resource_subtype',
              'status_type',
              'text',
              'title',
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_updates/:status_update_gid',
    sValidator('param', type({ status_update_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_updates',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        parent: 'string',
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'author',
              'author.name',
              'created_at',
              'created_by',
              'created_by.name',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_text',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'modified_at',
              'num_hearts',
              'num_likes',
              'offset',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'path',
              'reaction_summary',
              'reaction_summary.count',
              'reaction_summary.emoji_base',
              'reaction_summary.reacted',
              'reaction_summary.variant',
              'resource_subtype',
              'status_type',
              'text',
              'title',
              'uri',
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_updates',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'author',
              'author.name',
              'created_at',
              'created_by',
              'created_by.name',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_text',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'modified_at',
              'num_hearts',
              'num_likes',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'reaction_summary',
              'reaction_summary.count',
              'reaction_summary.emoji_base',
              'reaction_summary.reacted',
              'reaction_summary.variant',
              'resource_subtype',
              'status_type',
              'text',
              'title',
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': StatusUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
