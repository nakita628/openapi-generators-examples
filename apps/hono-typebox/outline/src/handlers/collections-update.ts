import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const collectionsUpdateHandler = new Hono().post(
  '/collections.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      name: Type.Optional(Type.String({ maxLength: 100, examples: ['Human Resources'] })),
      description: Type.Optional(
        Type.String({
          maxLength: 100000,
          description:
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          examples: ['HR documentation is confidential and should be handled with care.'],
        }),
      ),
      data: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
          },
        ),
      ),
      permission: Type.Optional(PermissionSchema),
      icon: Type.Optional(
        Type.String({
          description: 'A string that represents an icon in the outline-icons package or an emoji',
        }),
      ),
      color: Type.Optional(
        Type.String({
          description: 'A hex color code for the collection icon',
          examples: ['#123123'],
        }),
      ),
      sharing: Type.Optional(
        Type.Boolean({
          description: 'Whether public sharing of documents is allowed',
          examples: [false],
        }),
      ),
      deprecatedReason: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 2000,
            description:
              'The reason the collection was archived. Can only be updated on an archived collection.',
          }),
          Type.Null(),
        ]),
      ),
      ownerIds: Type.Optional(
        Type.Array(Type.String({ format: 'uuid' }), {
          maxItems: 5,
          description:
            'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
