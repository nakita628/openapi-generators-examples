import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { QueryExemplarsPostInputBodySchema } from '../components'

export const queryExemplarsHandler = new Hono()
  .get(
    '/query_exemplars',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        end: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        query: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/query_exemplars', tbValidator('form', QueryExemplarsPostInputBodySchema), (c) => { throw new Error('Not implemented') })
