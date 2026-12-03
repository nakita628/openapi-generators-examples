import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsUpdateHandler = new Hono().post(
  '/groups.update',
  sValidator(
    'json',
    type({
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the group icon in hex format.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
