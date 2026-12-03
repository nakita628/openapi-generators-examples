import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    tbValidator(
      'param',
      Type.Object({ set: Type.String(), timeOfDay: Type.String(), first: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('small'), Type.Literal('medium'), Type.Literal('large')]),
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        fontsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2,
                () => 'must be >= 2',
              ),
              (value) => Number(value) <= 24,
              () => 'must be <= 24',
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
    '/icons/:set/:timeOfDay/:first/:second',
    tbValidator(
      'param',
      Type.Object({
        set: Type.String(),
        timeOfDay: Type.String(),
        first: Type.String(),
        second: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('small'), Type.Literal('medium'), Type.Literal('large')]),
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        fontsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2,
                () => 'must be >= 2',
              ),
              (value) => Number(value) <= 24,
              () => 'must be <= 24',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/icons', (c) => { throw new Error('Not implemented') })
