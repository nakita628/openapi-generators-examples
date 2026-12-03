import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      v.object({
        priceAssociationId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      v.object({
        priceAssociationId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        orderType: v.pipe(v.optional(v.string(), 'orderType'), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), 'pricetable1'),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), 'RR'), v.description('Delivery location')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      v.object({
        priceAssociationId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/session/schema',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_v/custom-prices/session/schema',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
