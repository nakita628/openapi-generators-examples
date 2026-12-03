import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      accept: Type.Optional(Type.String({ default: 'application/json' })),
    }),
  ),
  tbValidator(
    'json',
    Type.Object(
      {
        public: Type.Object(
          {
            customSessionKeys: Type.Optional(
              Type.Object(
                {
                  value: Type.Optional(
                    Type.String({ description: 'Order Configuration criteria', default: '' }),
                  ),
                },
                {
                  description: 'Contains every schema criteria. This is a serialized JSON object',
                  default: { value: '{"state":"ES","orderType":"res"}' },
                },
              ),
            ),
          },
          { description: 'Object to register session criteria' },
        ),
      },
      { description: '' },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
