import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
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
        civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
        civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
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
        civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
        civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
        searchString: Type.Optional(Type.String({ default: 'water' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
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
        civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
        civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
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
        civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
        civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
        searchString: Type.Optional(Type.String({ default: 'water' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
