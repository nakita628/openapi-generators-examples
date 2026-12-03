import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const nrlmsise00Handler = new Hono().get(
  '/nrlmsise00',
  tbValidator(
    'query',
    Type.Object({
      year: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      month: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      day: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      altitude: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      geodetic_latitude: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      geodetic_longitude: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      utc: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      f107a: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      f107: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      ap: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
