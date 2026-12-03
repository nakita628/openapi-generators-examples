import { t, type UnwrapSchema } from 'elysia'

export const WaybackModel = {
  getWaybackV1AvailableQuery: t.Object({
    url: t.String(),
    timestamp: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    timeout: t.Optional(t.Number({ default: 5 })),
    closest: t.Optional(t.UnionEnum(['either', 'before', 'after'], { default: 'either' })),
    status_code: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('200'),
              t.Literal('201'),
              t.Literal('202'),
              t.Literal('203'),
              t.Literal('204'),
              t.Literal('205'),
              t.Literal('206'),
              t.Literal('300'),
              t.Literal('301'),
              t.Literal('302'),
              t.Literal('303'),
              t.Literal('304'),
              t.Literal('305'),
              t.Literal('306'),
              t.Literal('307'),
              t.Literal('308'),
              t.Literal('400'),
              t.Literal('401'),
              t.Literal('402'),
              t.Literal('403'),
              t.Literal('404'),
              t.Literal('405'),
              t.Literal('406'),
              t.Literal('407'),
              t.Literal('408'),
              t.Literal('409'),
              t.Literal('410'),
              t.Literal('411'),
              t.Literal('412'),
              t.Literal('413'),
              t.Literal('414'),
              t.Literal('415'),
              t.Literal('416'),
              t.Literal('417'),
              t.Literal('418'),
              t.Literal('421'),
              t.Literal('426'),
              t.Literal('428'),
              t.Literal('429'),
              t.Literal('431'),
              t.Literal('500'),
              t.Literal('501'),
              t.Literal('502'),
              t.Literal('503'),
              t.Literal('504'),
              t.Literal('505'),
              t.Literal('506'),
              t.Literal('507'),
              t.Literal('511'),
            ]),
            t.UnionEnum(
              [
                200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
                401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
                418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
              ],
              { default: undefined },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 200
            | 201
            | 202
            | 203
            | 204
            | 205
            | 206
            | 300
            | 301
            | 302
            | 303
            | 304
            | 305
            | 306
            | 307
            | 308
            | 400
            | 401
            | 402
            | 403
            | 404
            | 405
            | 406
            | 407
            | 408
            | 409
            | 410
            | 411
            | 412
            | 413
            | 414
            | 415
            | 416
            | 417
            | 418
            | 421
            | 426
            | 428
            | 429
            | 431
            | 500
            | 501
            | 502
            | 503
            | 504
            | 505
            | 506
            | 507
            | 511 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    tag: t.Optional(t.String()),
  }),
  postWaybackV1AvailableQuery: t.Object({
    url: t.String(),
    timestamp: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    timeout: t.Optional(t.Number({ default: 5 })),
    closest: t.Optional(t.UnionEnum(['either', 'before', 'after'], { default: 'either' })),
    status_code: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('200'),
              t.Literal('201'),
              t.Literal('202'),
              t.Literal('203'),
              t.Literal('204'),
              t.Literal('205'),
              t.Literal('206'),
              t.Literal('300'),
              t.Literal('301'),
              t.Literal('302'),
              t.Literal('303'),
              t.Literal('304'),
              t.Literal('305'),
              t.Literal('306'),
              t.Literal('307'),
              t.Literal('308'),
              t.Literal('400'),
              t.Literal('401'),
              t.Literal('402'),
              t.Literal('403'),
              t.Literal('404'),
              t.Literal('405'),
              t.Literal('406'),
              t.Literal('407'),
              t.Literal('408'),
              t.Literal('409'),
              t.Literal('410'),
              t.Literal('411'),
              t.Literal('412'),
              t.Literal('413'),
              t.Literal('414'),
              t.Literal('415'),
              t.Literal('416'),
              t.Literal('417'),
              t.Literal('418'),
              t.Literal('421'),
              t.Literal('426'),
              t.Literal('428'),
              t.Literal('429'),
              t.Literal('431'),
              t.Literal('500'),
              t.Literal('501'),
              t.Literal('502'),
              t.Literal('503'),
              t.Literal('504'),
              t.Literal('505'),
              t.Literal('506'),
              t.Literal('507'),
              t.Literal('511'),
            ]),
            t.UnionEnum(
              [
                200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
                401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
                418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
              ],
              { default: undefined },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 200
            | 201
            | 202
            | 203
            | 204
            | 205
            | 206
            | 300
            | 301
            | 302
            | 303
            | 304
            | 305
            | 306
            | 307
            | 308
            | 400
            | 401
            | 402
            | 403
            | 404
            | 405
            | 406
            | 407
            | 408
            | 409
            | 410
            | 411
            | 412
            | 413
            | 414
            | 415
            | 416
            | 417
            | 418
            | 421
            | 426
            | 428
            | 429
            | 431
            | 500
            | 501
            | 502
            | 503
            | 504
            | 505
            | 506
            | 507
            | 511 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    tag: t.Optional(t.String()),
  }),
} as const

export type WaybackModel = {
  [k in keyof typeof WaybackModel]: UnwrapSchema<(typeof WaybackModel)[k]>
}
