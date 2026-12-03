import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        path: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        include_groups: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    sValidator(
      'form',
      z.object({
        group_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Group ID' })
          .exactOptional(),
        path: z.string().meta({ description: 'Folder path' }).exactOptional(),
        permission: z
          .string()
          .meta({
            description:
              ' Permission type.  Can be `admin`, `full`, `readonly`, `writeonly`, `list`, or `history`',
          })
          .exactOptional(),
        recursive: z
          .stringbool()
          .meta({ description: 'Apply to subfolders recursively?' })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'User ID.  Provide `username` or `user_id`' })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'User username.  Provide `username` or `user_id`' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
