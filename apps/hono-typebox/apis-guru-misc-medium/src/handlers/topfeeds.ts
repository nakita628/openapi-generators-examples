import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  tbValidator(
    'param',
    Type.Object({
      tag: Type.String({ examples: ['artificial-intelligence'] }),
      mode: Type.String({ examples: ['new'] }),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      after: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      count: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
