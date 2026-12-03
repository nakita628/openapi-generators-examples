import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const getChatAdministratorsHandler = new Hono().post(
  '/getChatAdministrators',
  tbValidator(
    'json',
    Type.Object({
      chat_id: Type.Union([Type.Integer(), Type.String()], {
        description:
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
      }),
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
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
