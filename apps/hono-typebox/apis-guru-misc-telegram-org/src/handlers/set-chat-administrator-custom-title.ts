import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const setChatAdministratorCustomTitleHandler = new Hono().post(
  '/setChatAdministratorCustomTitle',
  tbValidator(
    'json',
    Type.Object({
      chat_id: Type.Union([Type.Integer(), Type.String()], {
        description:
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
      }),
      custom_title: Type.String({
        description:
          'New custom title for the administrator; 0-16 characters, emoji are not allowed',
      }),
      user_id: Type.Integer({ description: 'Unique identifier of the target user' }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      chat_id: Type.Union(
        [
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ],
        {
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        },
      ),
      custom_title: Type.String({
        description:
          'New custom title for the administrator; 0-16 characters, emoji are not allowed',
      }),
      user_id: Codec(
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
