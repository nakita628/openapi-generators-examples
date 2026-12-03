import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userDictHandler = new Hono().get(
  '/user_dict',
  sValidator(
    'query',
    z.object({
      enable_compound_accent: z
        .stringbool()
        .default(false)
        .meta({
          description:
            '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
