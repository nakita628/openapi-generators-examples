import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.Any({ description: "User's email", default: '' })),
        orderType: Type.Optional(Type.String({ description: 'Order type', default: '' })),
        pricetable: Type.Optional(
          Type.String({
            description: 'Name of the Price Table associated with the scenario',
            default: '',
          }),
        ),
        state: Type.Optional(Type.String({ description: 'Delivery location', default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    tbValidator(
      'param',
      Type.Object({
        priceAssociationId: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    tbValidator(
      'param',
      Type.Object({
        priceAssociationId: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        orderType: Type.Optional(Type.String({ description: 'Order type', default: 'orderType' })),
        pricetable: Type.Optional(
          Type.String({
            description: 'Name of the Price Table associated with the scenario',
            default: 'pricetable1',
          }),
        ),
        state: Type.Optional(Type.String({ description: 'Delivery location', default: 'RR' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    tbValidator(
      'param',
      Type.Object({
        priceAssociationId: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/session/schema',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_v/custom-prices/session/schema',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Optional(
        Type.Object(
          {
            fields: Type.Optional(
              Type.Array(
                Type.Optional(
                  Type.Object(
                    {
                      name: Type.Optional(
                        Type.String({ description: 'Criteria name', default: 'orderType' }),
                      ),
                      type: Type.Optional(
                        Type.String({ description: 'Criteria type', default: 'string' }),
                      ),
                    },
                    { default: { name: 'orderType', type: 'string' } },
                  ),
                ),
                {
                  description: 'Order Configuration criteria',
                  default: [
                    { name: 'orderType', type: 'string' },
                    { name: 'state', type: 'string' },
                  ],
                },
              ),
            ),
            useEmail: Type.Optional(
              Type.Boolean({
                description: "If the custom price should use the user's e-mail to validate it",
                default: true,
              }),
            ),
          },
          {
            default: {
              fields: [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
              useEmail: true,
            },
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
