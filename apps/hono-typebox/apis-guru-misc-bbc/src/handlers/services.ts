import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const servicesHandler = new Hono().get(
  '/services',
  tbValidator(
    'query',
    Type.Object({
      end_from: Type.Optional(Type.String({ format: 'date-time' })),
      end_to: Type.Optional(Type.String({ format: 'date-time' })),
      mid: Type.Optional(Type.Array(Type.String())),
      page: Type.Optional(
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
      page_size: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 300,
            () => 'must be <= 300',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      partner_id: Type.Optional(
        Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
      ),
      partner_pid: Type.Optional(
        Type.Array(
          Type.Optional(
            Type.String({
              pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
              minLength: 8,
              default: 's0000001',
            }),
          ),
        ),
      ),
      q: Type.Optional(Type.String()),
      service_type: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('Interactive'),
            Type.Literal('Local Radio'),
            Type.Literal('Master Brand Only'),
            Type.Literal('National Radio'),
            Type.Literal('On Demand'),
            Type.Literal('Regional Radio'),
            Type.Literal('Simulcast'),
            Type.Literal('TV'),
            Type.Literal('Web Only'),
            Type.Literal('Webcast'),
          ]),
        ),
      ),
      sid: Type.Optional(Type.Array(Type.String())),
      start_from: Type.Optional(Type.String({ format: 'date-time' })),
      start_to: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
