import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BlankEnumSchema, DeviceSchema, TimezoneEnumSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/devices/',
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
        search: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        user__account_roles__account: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', DeviceSchema),
    tbValidator(
      'form',
      Type.Object({
        battery_level: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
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
        brand: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        build_number: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        device_country: Type.Optional(Type.Union([Type.String({ maxLength: 2 }), Type.Null()])),
        device_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        device_locale: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        free_disk_storage: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -9223372036854776000,
                  () => 'must be >= -9223372036854776000',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        id: Type.String({ format: 'uuid', readOnly: true }),
        ios_app_tracking_permission: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
        ),
        is_charging: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        location_permission: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
        ),
        manufacturer: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        model: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        motion_permission: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
        ),
        notification_permission: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
        ),
        readable_version: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        system_name: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        system_version: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        timezone: Type.Optional(Type.Union([TimezoneEnumSchema, BlankEnumSchema])),
        url: Type.String({ format: 'uri', readOnly: true }),
        user: Type.String({ format: 'uri' }),
        version: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
