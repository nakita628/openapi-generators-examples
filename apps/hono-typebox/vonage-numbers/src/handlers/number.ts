import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CountrySchema, NumberDetailsSchema, NumberDetailsUpdateSchema } from '../components'

export const numberHandler = new Hono()
  .post('/number/buy', tbValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post('/number/cancel', tbValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number/search',
    tbValidator(
      'query',
      Type.Object({
        country: CountrySchema,
        type: Type.Optional(
          Type.Union([
            Type.Literal('landline'),
            Type.Literal('mobile-lvn'),
            Type.Literal('landline-toll-free'),
          ]),
        ),
        pattern: Type.Optional(Type.String()),
        search_pattern: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], { default: 0 }),
        ),
        features: Type.Optional(
          Type.Union([
            Type.Literal('SMS'),
            Type.Literal('VOICE'),
            Type.Literal('SMS,VOICE'),
            Type.Literal('MMS'),
            Type.Literal('SMS,MMS'),
            Type.Literal('VOICE,MMS'),
            Type.Literal('SMS,MMS,VOICE'),
          ]),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        index: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number/update', tbValidator('form', NumberDetailsUpdateSchema), (c) => { throw new Error('Not implemented') })
