import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesCreateHandler = new Hono().post(
  '/templates.create',
  sValidator(
    'json',
    type({
      'id?': type('string.uuid').describe('Optionally provide a specific UUID for the template.'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title of the template. Required when publishing.'),
      'data?': type({}).describe(
        'The body of the template as a Prosemirror document. Required when publishing.',
      ),
      'icon?': type('string | null').describe('An emoji to use as the template icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the template icon in hex format.'),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection to which the template belongs.',
      ),
      'publish?': type('boolean').describe(
        'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
