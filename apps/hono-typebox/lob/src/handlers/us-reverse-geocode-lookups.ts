import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LocationSchema } from '../components'

export const usReverseGeocodeLookupsHandler = new Hono().post(
  '/us_reverse_geocode_lookups',
  tbValidator(
    'query',
    Type.Object({
      size: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 50,
            () => 'must be <= 50',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  tbValidator('json', LocationSchema),
  tbValidator(
    'form',
    Type.Object({
      latitude: Type.Union([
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
        Type.Null(),
      ]),
      longitude: Type.Union([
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
        Type.Null(),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
