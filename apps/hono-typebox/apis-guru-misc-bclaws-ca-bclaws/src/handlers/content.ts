import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentHandler = new Hono()
  .get(
    '/content/:aspectId',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content/:aspectId/:civixDocumentId',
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
        civixDocumentId: Type.Optional(Type.String({ default: 'statreg' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
