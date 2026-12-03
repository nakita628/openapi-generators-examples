import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LocationTypeEnumSchema,
  PatchedTimeLocationFeatureSchema,
  TimeLocationFeatureSchema,
  TimeLocationStateEnumSchema,
} from '../components'

export const timeLocationFeaturesHandler = new Hono()
  .get(
    '/time_location_features/',
    tbValidator(
      'query',
      Type.Object({
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        cursor: Type.Optional(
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        page_size: Type.Optional(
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
        state: Type.Optional(
          Type.Union([Type.Literal('unknown'), Type.Literal('stopped'), Type.Literal('moving')]),
        ),
        time__date: Type.Optional(Type.String({ format: 'date' })),
        time__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        time__gt: Type.Optional(Type.String()),
        time__gt_or_isnull: Type.Optional(Type.String()),
        time__gte: Type.Optional(Type.String()),
        time__gte_or_isnull: Type.Optional(Type.String()),
        time__lt: Type.Optional(Type.String()),
        time__lt_or_isnull: Type.Optional(Type.String()),
        time__lte: Type.Optional(Type.String()),
        time__lte_or_isnull: Type.Optional(Type.String()),
        updated_at__date: Type.Optional(Type.String({ format: 'date' })),
        updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        updated_at__gt: Type.Optional(Type.String()),
        updated_at__gt_or_isnull: Type.Optional(Type.String()),
        updated_at__gte: Type.Optional(Type.String()),
        updated_at__gte_or_isnull: Type.Optional(Type.String()),
        updated_at__lt: Type.Optional(Type.String()),
        updated_at__lt_or_isnull: Type.Optional(Type.String()),
        updated_at__lte: Type.Optional(Type.String()),
        updated_at__lte_or_isnull: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/time_location_features/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', TimeLocationFeatureSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          accuracy: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          altitude: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          battery_level: Type.Optional(
            Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
          ),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          heading: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          id: Type.String({ format: 'uuid', readOnly: true }),
          location: Type.Object({
            coordinates: Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 2, maxItems: 2 },
            ),
            type: LocationTypeEnumSchema,
          }),
          model: Type.String({ readOnly: true }),
          source: Type.String({ readOnly: true }),
          speed: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(TimeLocationStateEnumSchema),
          time: Type.String({ format: 'date-time' }),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          user: Type.String({ format: 'uri', readOnly: true }),
        },
        {
          description:
            'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_location_features/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_location_features/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', TimeLocationFeatureSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          accuracy: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          altitude: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          battery_level: Type.Optional(
            Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
          ),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          heading: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          id: Type.String({ format: 'uuid', readOnly: true }),
          location: Type.Object({
            coordinates: Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 2, maxItems: 2 },
            ),
            type: LocationTypeEnumSchema,
          }),
          model: Type.String({ readOnly: true }),
          source: Type.String({ readOnly: true }),
          speed: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(TimeLocationStateEnumSchema),
          time: Type.String({ format: 'date-time' }),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          user: Type.String({ format: 'uri', readOnly: true }),
        },
        {
          description:
            'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_location_features/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/time_location_features/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedTimeLocationFeatureSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          accuracy: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          altitude: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          battery_level: Type.Optional(
            Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
          ),
          created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          heading: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
          location: Type.Optional(
            Type.Object({
              coordinates: Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                { minItems: 2, maxItems: 2 },
              ),
              type: LocationTypeEnumSchema,
            }),
          ),
          model: Type.Optional(Type.String({ readOnly: true })),
          source: Type.Optional(Type.String({ readOnly: true })),
          speed: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= -2147483648,
                    () => 'must be >= -2147483648',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(TimeLocationStateEnumSchema),
          time: Type.Optional(Type.String({ format: 'date-time' })),
          updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          user: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        },
        {
          description:
            'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
