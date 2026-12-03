import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesCreateHandler = new Hono().post(
  '/templates.create',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Optionally provide a specific UUID for the template.',
        }),
      ),
      title: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The title of the template. Required when publishing.',
        }),
      ),
      data: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'The body of the template as a Prosemirror document. Required when publishing.',
          },
        ),
      ),
      icon: Type.Optional(
        Type.Union([
          Type.String({ description: 'An emoji to use as the template icon.' }),
          Type.Null(),
        ]),
      ),
      color: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#[0-9A-Fa-f]{6}$',
            description: 'The color of the template icon in hex format.',
          }),
          Type.Null(),
        ]),
      ),
      collectionId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier for the collection to which the template belongs.',
        }),
      ),
      publish: Type.Optional(
        Type.Boolean({
          description:
            'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
          default: true,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
