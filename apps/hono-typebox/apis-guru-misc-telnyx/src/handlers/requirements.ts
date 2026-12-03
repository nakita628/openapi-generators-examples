import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const requirementsHandler = new Hono()
  .get(
    '/requirements',
    tbValidator(
      'query',
      Type.Object({
        'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
        'filter[phone_number_type]': Type.Optional(
          Type.Union([Type.Literal('local'), Type.Literal('national'), Type.Literal('toll-free')], {
            examples: ['local'],
          }),
        ),
        'filter[action]': Type.Optional(
          Type.Union([Type.Literal('ordering'), Type.Literal('porting')], {
            examples: ['porting'],
          }),
        ),
        'sort[]': Type.Optional(
          Type.Union(
            [
              Type.Literal('action'),
              Type.Literal('country_code'),
              Type.Literal('locality'),
              Type.Literal('phone_number_type'),
            ],
            { examples: ['country_code'] },
          ),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requirements/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
