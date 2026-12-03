import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StatusUpdateRequestSchema } from '../components'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates/:status_update_gid',
    sValidator('param', z.object({ status_update_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_updates/:status_update_gid',
    sValidator('param', z.object({ status_update_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_updates',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_updates',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: StatusUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
