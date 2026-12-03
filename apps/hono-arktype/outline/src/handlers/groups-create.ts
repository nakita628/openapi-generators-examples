import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  sValidator(
    'json',
    type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe('A short description of the group.'),
      'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the group icon in hex format.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
