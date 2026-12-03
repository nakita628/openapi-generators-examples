import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const collectionsUpdateHandler = new Hono().post(
  '/collections.update',
  sValidator(
    'json',
    type({
      id: 'string.uuid',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'description?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe(
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        ),
      'data?': type({}).describe(
        'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
      ),
      'permission?': PermissionSchema,
      'icon?': type('string').describe(
        'A string that represents an icon in the outline-icons package or an emoji',
      ),
      'color?': type('string').describe('A hex color code for the collection icon'),
      'sharing?': type('boolean').describe('Whether public sharing of documents is allowed'),
      'deprecatedReason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'The reason the collection was archived. Can only be updated on an archived collection.',
        ),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
