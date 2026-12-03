import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const emailListsHandler = new Hono()
  .get(
    '/email-lists',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-lists',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        emails: Type.Array(Type.String(), {
          description: 'Array of email addresses to include in the email list. ',
          examples: [['johns@example.com', 'jdoe@example.com']],
        }),
        name: Type.String({
          description: 'Name of the email list. ',
          examples: ['My friends list'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-lists/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email-lists/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email-lists/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        emails: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Email addresses that replace existing list.',
            examples: [['yuk@example.com', 'jdoe@example.com']],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of the email list.', examples: ['My friends list'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
