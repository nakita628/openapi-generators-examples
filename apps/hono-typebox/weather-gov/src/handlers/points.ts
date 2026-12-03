import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pointsHandler = new Hono()
  .get(
    '/points/:latitude,:longitude',
    tbValidator(
      'param',
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -90,
                () => 'must be >= -90',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.0001),
                    Math.abs(remainder + 0.0001),
                  ) < 1e-10)(number % 0.0001))(Number(value)),
            () => 'must be multiple of 0.0001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -180,
                () => 'must be >= -180',
              ),
              (value) => Number(value) <= 180,
              () => 'must be <= 180',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.0001),
                    Math.abs(remainder + 0.0001),
                  ) < 1e-10)(number % 0.0001))(Number(value)),
            () => 'must be multiple of 0.0001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/radio',
    tbValidator(
      'param',
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -90,
                () => 'must be >= -90',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.0001),
                    Math.abs(remainder + 0.0001),
                  ) < 1e-10)(number % 0.0001))(Number(value)),
            () => 'must be multiple of 0.0001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -180,
                () => 'must be >= -180',
              ),
              (value) => Number(value) <= 180,
              () => 'must be <= 180',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.0001),
                    Math.abs(remainder + 0.0001),
                  ) < 1e-10)(number % 0.0001))(Number(value)),
            () => 'must be multiple of 0.0001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/stations',
    tbValidator(
      'param',
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -90,
                () => 'must be >= -90',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.0001),
                    Math.abs(remainder + 0.0001),
                  ) < 1e-10)(number % 0.0001))(Number(value)),
            () => 'must be multiple of 0.0001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -180,
                () => 'must be >= -180',
              ),
              (value) => Number(value) <= 180,
              () => 'must be <= 180',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.0001),
                    Math.abs(remainder + 0.0001),
                  ) < 1e-10)(number % 0.0001))(Number(value)),
            () => 'must be multiple of 0.0001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
