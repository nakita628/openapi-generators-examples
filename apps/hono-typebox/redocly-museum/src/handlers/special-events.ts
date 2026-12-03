import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SpecialEventFieldsSchema, SpecialEventSchema } from '../components'

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-02-23'] })),
        endDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-04-18'] })),
        page: Type.Optional(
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 30,
              () => 'must be <= 30',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/special-events', tbValidator('json', SpecialEventSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/special-events/:eventId',
    tbValidator(
      'param',
      Type.Object({
        eventId: Type.String({
          format: 'uuid',
          examples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/special-events/:eventId',
    tbValidator(
      'param',
      Type.Object({
        eventId: Type.String({
          format: 'uuid',
          examples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/special-events/:eventId',
    tbValidator(
      'param',
      Type.Object({
        eventId: Type.String({
          format: 'uuid',
          examples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
        }),
      }),
    ),
    tbValidator('json', SpecialEventFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
