import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  tbValidator(
    'query',
    Type.Object({
      'id-exclusive-required': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '12',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 10,
                () => 'must be > 10',
              ),
              (value) => Number(value) < 20,
              () => 'must be < 20',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 2) % 1 === 0) ||
                ((remainder) =>
                  Math.min(Math.abs(remainder), Math.abs(remainder - 2), Math.abs(remainder + 2)) <
                  1e-10)(number % 2))(Number(value)),
            () => 'must be multiple of 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'id-exclusive-required-schema-v4': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '12',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 10,
                () => 'must be > 10',
              ),
              (value) => Number(value) < 20,
              () => 'must be < 20',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 2) % 1 === 0) ||
                ((remainder) =>
                  Math.min(Math.abs(remainder), Math.abs(remainder - 2), Math.abs(remainder + 2)) <
                  1e-10)(number % 2))(Number(value)),
            () => 'must be multiple of 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
