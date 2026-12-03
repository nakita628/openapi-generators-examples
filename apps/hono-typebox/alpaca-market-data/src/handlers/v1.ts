import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DataQualitySchema, RegionSchema, SortSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  tbValidator(
    'query',
    Type.Object({
      symbols: Type.Optional(Type.String()),
      cusips: Type.Optional(Type.String()),
      types: Type.Optional(Type.String()),
      region: Type.Optional(RegionSchema),
      start: Type.Optional(Type.String({ format: 'date' })),
      end: Type.Optional(Type.String({ format: 'date' })),
      ids: Type.Optional(Type.String()),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      data_quality: Type.Optional(DataQualitySchema),
      page_token: Type.Optional(Type.String()),
      sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
