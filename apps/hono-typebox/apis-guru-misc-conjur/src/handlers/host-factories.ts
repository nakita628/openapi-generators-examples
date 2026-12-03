import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  tbValidator(
    'header',
    Type.Object({
      'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    }),
  ),
  tbValidator(
    'form',
    Type.Object(
      {
        annotations: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Annotations to apply to the new host',
              examples: [{ description: 'new db host', puppet: 'true' }],
            },
          ),
        ),
        id: Type.String({
          description:
            'Identifier of the host to be created. It will be created within the account of the host factory.',
          examples: ['my-new-host'],
        }),
      },
      { examples: [{ id: 'new-host' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
