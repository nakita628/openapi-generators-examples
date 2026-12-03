import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesUpdateHandler = new Hono().post(
  '/templates.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
      title: Type.Optional(Type.String({ description: 'The title of the template.' })),
      data: Type.Optional(
        Type.Object({}, { description: 'The body of the template as a Prosemirror document.' }),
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
      fullWidth: Type.Optional(
        Type.Boolean({ description: 'Whether the template should be displayed full width.' }),
      ),
      collectionId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
          }),
          Type.Null(),
        ]),
      ),
      publish: Type.Optional(
        Type.Boolean({
          description:
            'Set to true to publish a draft template so it becomes available to other members.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
