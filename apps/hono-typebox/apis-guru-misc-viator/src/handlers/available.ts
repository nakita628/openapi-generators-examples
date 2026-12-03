import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const availableHandler = new Hono().post(
  '/available/products',
  tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
  tbValidator(
    'json',
    Type.Object({
      currencyCode: Type.Optional(
        Type.String({
          description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
        }),
      ),
      endDate: Type.Optional(
        Type.String({
          description: '**end date** of the date range to search within (must be in the future)',
        }),
      ),
      numAdults: Type.Optional(
        Type.Integer({
          description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
        }),
      ),
      productCodes: Type.Optional(
        Type.Array(Type.String(), {
          description:
            '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
          examples: [['5010SYDNEY', '2280SUN', '9169P50']],
        }),
      ),
      startDate: Type.Optional(
        Type.String({
          description: '**start date** of the date range to search within (must be in the future)',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
