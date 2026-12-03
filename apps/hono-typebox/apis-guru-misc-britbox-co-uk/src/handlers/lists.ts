import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const listsHandler = new Hono()
  .get(
    '/lists',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_rating: Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        order_by: Type.Optional(
          Type.Union([
            Type.Literal('a-z'),
            Type.Literal('release-year'),
            Type.Literal('date-added'),
          ]),
        ),
        item_type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('program'),
            Type.Literal('link'),
            Type.Literal('trailer'),
            Type.Literal('channel'),
            Type.Literal('customAsset'),
          ]),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_rating: Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        order_by: Type.Optional(
          Type.Union([
            Type.Literal('a-z'),
            Type.Literal('release-year'),
            Type.Literal('date-added'),
          ]),
        ),
        param: Type.Optional(Type.String()),
        item_type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('program'),
            Type.Literal('link'),
            Type.Literal('trailer'),
            Type.Literal('channel'),
            Type.Literal('customAsset'),
          ]),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
