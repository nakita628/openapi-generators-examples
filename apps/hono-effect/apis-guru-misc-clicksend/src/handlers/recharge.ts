import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const rechargeHandler = new Hono()
  .get('/recharge/credit-card', (c) => { throw new Error('Not implemented') })
  .put(
    '/recharge/credit-card',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bank_name: Schema.String.annotate({
            description: "Your bank's name that issued the credit card.",
          }),
          cvc: Schema.Number.annotate({ description: 'Your CVC digits.' }),
          expiry_month: Schema.Number.annotate({ description: 'Your credit card expiry month.' }),
          expiry_year: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Your credit card expiry year.' }),
          ),
          name: Schema.String.annotate({ description: 'Your name.' }),
          number: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Your credit card no.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              bank_name: 'Robotic Banking',
              cvc: '123',
              expiry_month: '05',
              expiry_year: '2016',
              name: 'Roland Robot',
              number: '5520000000000000',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/packages?country=:country',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/purchase/:package_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          package_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/recharge/transactions', (c) => { throw new Error('Not implemented') })
  .get(
    '/recharge/transactions/:transaction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
