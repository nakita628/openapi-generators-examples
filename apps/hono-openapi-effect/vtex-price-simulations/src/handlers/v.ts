import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.Unknown.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: "User's email" }),
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price association ID',
                    }),
                    orderType: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: 'Order type' }),
                    pricetable: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({
                      description: 'Name of the Price Table associated with the scenario',
                    }),
                    state: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: 'Delivery location' }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: "User's email",
          }),
          orderType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order type',
          }),
          pricetable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the Price Table associated with the scenario',
          }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.Unknown.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: "User's email" }),
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price association ID',
                    }),
                    orderType: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: 'Order type' }),
                    pricetable: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({
                      description: 'Name of the Price Table associated with the scenario',
                    }),
                    state: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: 'Delivery location' }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.Unknown.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: "User's email" }),
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price association ID',
                    }),
                    orderType: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: 'Order type' }),
                    pricetable: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({
                      description: 'Name of the Price Table associated with the scenario',
                    }),
                    state: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('')),
                    ).annotate({ description: 'Delivery location' }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orderType')),
          ).annotate({ description: 'Order type' }),
          pricetable: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('pricetable1')),
          ).annotate({ description: 'Name of the Price Table associated with the scenario' }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('RR'))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.String.pipe(
                    Schema.withDecodingDefault(
                      Effect.succeed(
                        'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
                      ),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fields: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('orderType')),
                        ).annotate({ description: 'Criteria name' }),
                        type: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('string')),
                        ).annotate({ description: 'Criteria type' }),
                      }).pipe(
                        Schema.withDecodingDefault(
                          Effect.succeed({ name: 'orderType', type: 'string' }),
                        ),
                      ),
                    )
                      .pipe(
                        Schema.withDecodingDefault(
                          Effect.succeed([
                            { name: 'orderType', type: 'string' },
                            { name: 'state', type: 'string' },
                          ]),
                        ),
                      )
                      .annotate({ description: 'Order Configuration criteria' }),
                    useEmail: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(true)),
                    ).annotate({
                      description:
                        "If the custom price should use the user's e-mail to validate it",
                    }),
                  }).pipe(
                    Schema.withDecodingDefault(
                      Effect.succeed({
                        fields: [
                          { name: 'orderType', type: 'string' },
                          { name: 'state', type: 'string' },
                        ],
                        useEmail: true,
                      }),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fields: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('orderType')),
                        ).annotate({ description: 'Criteria name' }),
                        type: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('string')),
                        ).annotate({ description: 'Criteria type' }),
                      }).pipe(
                        Schema.withDecodingDefault(
                          Effect.succeed({ name: 'orderType', type: 'string' }),
                        ),
                      ),
                    )
                      .pipe(
                        Schema.withDecodingDefault(
                          Effect.succeed([
                            { name: 'orderType', type: 'string' },
                            { name: 'state', type: 'string' },
                          ]),
                        ),
                      )
                      .annotate({ description: 'Order Configuration criteria' }),
                    useEmail: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(true)),
                    ).annotate({
                      description:
                        "If the custom price should use the user's e-mail to validate it",
                    }),
                  }).pipe(
                    Schema.withDecodingDefault(
                      Effect.succeed({
                        fields: [
                          { name: 'orderType', type: 'string' },
                          { name: 'state', type: 'string' },
                        ],
                        useEmail: true,
                      }),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.Struct({
              name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('orderType')),
              ).annotate({ description: 'Criteria name' }),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('string')),
              ).annotate({ description: 'Criteria type' }),
            }).pipe(
              Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' })),
            ),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([
                  { name: 'orderType', type: 'string' },
                  { name: 'state', type: 'string' },
                ]),
              ),
            )
            .annotate({ description: 'Order Configuration criteria' }),
          useEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: "If the custom price should use the user's e-mail to validate it",
          }),
        }).pipe(
          Schema.withDecodingDefault(
            Effect.succeed({
              fields: [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
              useEmail: true,
            }),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
