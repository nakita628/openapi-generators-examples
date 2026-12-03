import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        'critics-pick': Type.Optional(Type.Union([Type.Literal('Y'), Type.Literal('N')])),
        reviewer: Type.Optional(Type.String()),
        'publication-date': Type.Optional(Type.String()),
        'opening-date': Type.Optional(Type.String()),
        offset: Type.Optional(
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
        order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    tbValidator(
      'param',
      Type.Object({ 'resource-type': Type.Union([Type.Literal('all'), Type.Literal('picks')]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        order: Type.Optional(
          Type.Union(
            [
              Type.Literal('by-title'),
              Type.Literal('by-publication-date'),
              Type.Literal('by-opening-date'),
            ],
            { default: 'by-publication-date' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
