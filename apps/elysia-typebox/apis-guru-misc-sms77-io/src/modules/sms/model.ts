import { t, type UnwrapSchema } from 'elysia'

export const SmsModel = {
  SmsQuery: t.Object({
    text: t.String(),
    to: t.String(),
    from: t.Optional(t.String()),
    foreign_id: t.Optional(t.String({ pattern: '^[A-Z|a-z|0-9|.|\\-|_|@]+' })),
    label: t.Optional(t.String({ pattern: '^[A-Z|a-z|0-9|.|\\-|_|@]+' })),
    udh: t.Optional(t.String()),
    delay: t.Optional(t.String()),
    debug: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    no_reload: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    unicode: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    flash: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    utf8: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    details: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    return_msg_id: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    json: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    performance_tracking: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('1'), t.Literal('0')]), t.UnionEnum([1, 0], { default: 0 })]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  SmsResponse200: t.Object({
    balance: t.Optional(t.Number({ format: 'float' })),
    debug: t.Optional(t.String()),
    messages: t.Optional(
      t.Array(
        t.Object({
          encoding: t.Optional(t.String()),
          error: t.Optional(t.String()),
          error_text: t.Optional(t.String()),
          id: t.Optional(t.String()),
          messages: t.Optional(t.Array(t.String())),
          parts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          recipient: t.Optional(t.String()),
          sender: t.Optional(t.String()),
          success: t.Optional(t.Boolean()),
          text: t.Optional(t.String()),
        }),
      ),
    ),
    sms_type: t.Optional(t.UnionEnum(['economy', 'direct'], { default: undefined })),
    success: t.Optional(t.String()),
    total_price: t.Optional(t.Number({ format: 'float' })),
  }),
} as const

export type SmsModel = { [k in keyof typeof SmsModel]: UnwrapSchema<(typeof SmsModel)[k]> }
