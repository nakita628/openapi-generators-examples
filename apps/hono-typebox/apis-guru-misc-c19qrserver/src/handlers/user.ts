import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userHandler = new Hono()
  .post(
    '/user',
    tbValidator(
      'json',
      Type.Object({
        admin: Type.Optional(
          Type.Boolean({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          }),
        ),
        email: Type.Optional(
          Type.String({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          }),
        ),
        read_only: Type.Optional(
          Type.Boolean({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
