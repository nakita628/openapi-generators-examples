import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BoardingTokenRequestSchema } from '../components'

export const merchantsHandler = new Hono()
  .post(
    '/merchants/:merchantId/generatePaymentsAppBoardingToken',
    tbValidator('param', Type.Object({ merchantId: Type.String({ minLength: 1 }) })),
    tbValidator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentsApps',
    tbValidator('param', Type.Object({ merchantId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'query',
      Type.Object({
        statuses: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
  .post(
    '/merchants/:merchantId/paymentsApps/:installationId/revoke',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String({ minLength: 1 }),
        installationId: Type.String({ minLength: 1 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores/:storeId/generatePaymentsAppBoardingToken',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String({ minLength: 1 }),
        storeId: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId/paymentsApps',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String({ minLength: 1 }),
        storeId: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        statuses: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
