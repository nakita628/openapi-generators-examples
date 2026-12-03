import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pageHandler = new Hono().get(
  '/page',
  tbValidator(
    'query',
    Type.Object({
      path: Type.String(),
      list_page_size: Type.Optional(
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
      list_page_size_large: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
      max_list_prefetch: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 15,
            () => 'must be <= 15',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      item_detail_expand: Type.Optional(
        Type.Union([Type.Literal('all'), Type.Literal('children'), Type.Literal('ancestors')]),
      ),
      item_detail_select_season: Type.Optional(
        Type.Union([Type.Literal('first'), Type.Literal('latest')]),
      ),
      text_entry_format: Type.Optional(
        Type.Union([Type.Literal('markdown'), Type.Literal('html')], { default: 'markdown' }),
      ),
      max_rating: Type.Optional(Type.String()),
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
