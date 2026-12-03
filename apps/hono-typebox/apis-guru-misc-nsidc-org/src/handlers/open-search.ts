import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const openSearchHandler = new Hono().get(
  '/OpenSearch',
  tbValidator(
    'query',
    Type.Object({
      searchTerms: Type.Optional(Type.String()),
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
      startIndex: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      spatial: Type.Optional(Type.String({ default: '-180.0,-90.0,180.0,90.0' })),
      sortKeys: Type.Optional(
        Type.Union(
          [
            Type.Literal('score,,desc'),
            Type.Literal('spatial_area,,asc'),
            Type.Literal('spatial_area,,desc'),
            Type.Literal('temporal_duration,,asc'),
            Type.Literal('temporal_duration,,desc'),
            Type.Literal('updated,,desc'),
          ],
          { default: 'score,,desc' },
        ),
      ),
      startDate: Type.Optional(Type.String({ format: 'date' })),
      endDate: Type.Optional(Type.String({ format: 'date' })),
      facetFilters: Type.Optional(Type.String()),
      source: Type.Optional(
        Type.Union([Type.Literal('NSIDC'), Type.Literal('ADE')], { default: 'NSIDC' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
