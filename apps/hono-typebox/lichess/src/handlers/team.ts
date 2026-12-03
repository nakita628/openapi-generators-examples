import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    tbValidator(
      'form',
      Type.Object({
        message: Type.Optional(
          Type.String({
            minLength: 30,
            maxLength: 2000,
            description: 'Required if team manually reviews admission requests.',
          }),
        ),
        password: Type.Optional(
          Type.String({ description: 'Optional password, if the team requires one.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/quit',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/pm-all',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    tbValidator(
      'form',
      Type.Object({
        message: Type.Optional(
          Type.String({ description: 'The message to send to all your team members.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
