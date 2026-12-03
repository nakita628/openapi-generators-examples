import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const hotelsHandler = new Hono()
  .get(
    '/hotels',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Object({})),
        starRating: Type.Optional(Type.Object({})),
        country: Type.Optional(Type.Object({})),
        start: Type.Optional(Type.String({ examples: ['2021-05-20'] })),
        end: Type.Optional(Type.String({ examples: ['2021-05-22'] })),
        latitude: Type.Optional(
          Codec(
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
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        longitude: Type.Optional(
          Codec(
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
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        radius: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hotelIds: Type.Optional(
          Type.Array(Type.String({ examples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'] }), {
            examples: [
              ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
            ],
          }),
        ),
        created: Type.Optional(Type.Object({})),
        updated: Type.Optional(Type.Object({})),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortBy: Type.Optional(
          Type.String({ examples: ['name:asc,distance_m:desc'], default: 'createdAt:desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId',
    tbValidator('param', Type.Object({ hotelId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ examples: ['2021-05-20'] })),
        end: Type.Optional(Type.String({ examples: ['2021-05-22'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans',
    tbValidator('param', Type.Object({ hotelId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        updatedAt: Type.Optional(Type.Object({})),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(Type.String({ examples: ['2022-05-12'] })),
        end: Type.Optional(Type.String({ examples: ['2022-05-12'] })),
        roomId: Type.Optional(
          Type.String({ format: 'uuid', examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans/:ratePlanId',
    tbValidator(
      'param',
      Type.Object({
        hotelId: Type.String({ format: 'uuid' }),
        ratePlanId: Codec(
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
      'query',
      Type.Object({
        updatedAt: Type.Optional(Type.Object({})),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(Type.String({ examples: ['2022-05-12'] })),
        end: Type.Optional(Type.String({ examples: ['2022-05-12'] })),
        roomTypeId: Type.Optional(
          Type.String({ format: 'uuid', examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
