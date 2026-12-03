import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    describeRoute({
      description: 'Creates a new price association for a shopping scenario',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Price association ID'),
                  ),
                  orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
                  pricetable: v.pipe(
                    v.optional(v.string(), ''),
                    v.description('Name of the Price Table associated with the scenario'),
                  ),
                  state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create price association',
      tags: ['Price Association'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Retrieves price association for a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Price association ID'),
                  ),
                  orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
                  pricetable: v.pipe(
                    v.optional(v.string(), ''),
                    v.description('Name of the Price Table associated with the scenario'),
                  ),
                  state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get price association by ID',
      tags: ['Price Association'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Updates a price association for a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Price association ID'),
                  ),
                  orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
                  pricetable: v.pipe(
                    v.optional(v.string(), ''),
                    v.description('Name of the Price Table associated with the scenario'),
                  ),
                  state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update price association by ID',
      tags: ['Price Association'],
    }),
    validator(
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Disassociates a price association from a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.optional(
                  v.string(),
                  'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Disassociate price association by ID',
      tags: ['Price Association'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Retrieves all custom price for all shopping scenarios',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                              type: v.pipe(
                                v.optional(v.string(), 'string'),
                                v.description('Criteria type'),
                              ),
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
                      v.description(
                        "If the custom price should use the user's e-mail to validate it",
                      ),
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get custom prices schema',
      tags: ['Custom Prices'],
    }),
    validator(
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
    describeRoute({
      description: 'Creates a new custom price for a shopping scenario or updates an existing one',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                              type: v.pipe(
                                v.optional(v.string(), 'string'),
                                v.description('Criteria type'),
                              ),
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
                      v.description(
                        "If the custom price should use the user's e-mail to validate it",
                      ),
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create or Update custom prices schema',
      tags: ['Custom Prices'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
