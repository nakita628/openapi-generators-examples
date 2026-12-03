import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LocationTypeEnumSchema, PatchedRouteSchema, RouteSchema } from '../components'

export const routesHandler = new Hono()
  .get(
    '/routes/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        assignee: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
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
        ordering: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routes/',
    tbValidator('json', RouteSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        assignee: Type.Optional(Type.String({ format: 'uri' })),
        code: Type.String({ maxLength: 100 }),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        description: Type.Optional(Type.String()),
        end_location: Type.Optional(
          Type.Union([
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
            Type.Null(),
          ]),
        ),
        end_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        id: Type.String({ format: 'uuid', readOnly: true }),
        start_location: Type.Optional(
          Type.Union([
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
            Type.Null(),
          ]),
        ),
        start_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/routes/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/routes/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', RouteSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.String({ format: 'uri' }),
        assignee: Type.Optional(Type.String({ format: 'uri' })),
        code: Type.String({ maxLength: 100 }),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        description: Type.Optional(Type.String()),
        end_location: Type.Optional(
          Type.Union([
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
            Type.Null(),
          ]),
        ),
        end_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        id: Type.String({ format: 'uuid', readOnly: true }),
        start_location: Type.Optional(
          Type.Union([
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
            Type.Null(),
          ]),
        ),
        start_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/routes/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/routes/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedRouteSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Optional(Type.String({ format: 'uri' })),
        assignee: Type.Optional(Type.String({ format: 'uri' })),
        code: Type.Optional(Type.String({ maxLength: 100 })),
        created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        description: Type.Optional(Type.String()),
        end_location: Type.Optional(
          Type.Union([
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
            Type.Null(),
          ]),
        ),
        end_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
        start_location: Type.Optional(
          Type.Union([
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
            Type.Null(),
          ]),
        ),
        start_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
