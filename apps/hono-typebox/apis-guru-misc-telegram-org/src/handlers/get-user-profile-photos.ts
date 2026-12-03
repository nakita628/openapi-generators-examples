import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const getUserProfilePhotosHandler = new Hono().post(
  '/getUserProfilePhotos',
  tbValidator(
    'json',
    Type.Object({
      limit: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          default: 100,
        }),
      ),
      offset: Type.Optional(
        Type.Integer({
          description:
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
        }),
      ),
      user_id: Type.Integer({ description: 'Unique identifier of the target user' }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      offset: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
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
