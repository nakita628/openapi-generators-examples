import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const searchHandler = new Hono().get(
  '/search/:aspectId/fullsearch',
  tbValidator(
    'param',
    Type.Object({
      aspectId: Type.Optional(
        Type.Union(
          [
            Type.Literal('complete'),
            Type.Literal('corpreg'),
            Type.Literal('bcgaz1'),
            Type.Literal('bcgaz2'),
            Type.Literal('oic'),
            Type.Literal('psl'),
            Type.Literal('ecb'),
            Type.Literal('hscr'),
            Type.Literal('arch_oic'),
          ],
          { default: 'complete' },
        ),
      ),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      q: Type.Optional(Type.String({ default: 'water' })),
      s: Type.Optional(Type.String({ default: '0' })),
      e: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      nFrag: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      lFrag: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
