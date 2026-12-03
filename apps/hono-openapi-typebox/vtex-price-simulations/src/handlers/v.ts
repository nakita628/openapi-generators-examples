import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.Any({ description: "User's email", default: '' })),
                    id: Type.Integer({ description: 'Price association ID' }),
                    orderType: Type.Optional(
                      Type.String({ description: 'Order type', default: '' }),
                    ),
                    pricetable: Type.Optional(
                      Type.String({
                        description: 'Name of the Price Table associated with the scenario',
                        default: '',
                      }),
                    ),
                    state: Type.Optional(
                      Type.String({ description: 'Delivery location', default: '' }),
                    ),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.Any({ description: "User's email", default: '' })),
                    id: Type.Integer({ description: 'Price association ID' }),
                    orderType: Type.Optional(
                      Type.String({ description: 'Order type', default: '' }),
                    ),
                    pricetable: Type.Optional(
                      Type.String({
                        description: 'Name of the Price Table associated with the scenario',
                        default: '',
                      }),
                    ),
                    state: Type.Optional(
                      Type.String({ description: 'Delivery location', default: '' }),
                    ),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.Any({ description: "User's email", default: '' })),
                    id: Type.Integer({ description: 'Price association ID' }),
                    orderType: Type.Optional(
                      Type.String({ description: 'Order type', default: '' }),
                    ),
                    pricetable: Type.Optional(
                      Type.String({
                        description: 'Name of the Price Table associated with the scenario',
                        default: '',
                      }),
                    ),
                    state: Type.Optional(
                      Type.String({ description: 'Delivery location', default: '' }),
                    ),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          orderType: Type.Optional(
            Type.String({ description: 'Order type', default: 'orderType' }),
          ),
          pricetable: Type.Optional(
            Type.String({
              description: 'Name of the Price Table associated with the scenario',
              default: 'pricetable1',
            }),
          ),
          state: Type.Optional(Type.String({ description: 'Delivery location', default: 'RR' })),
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
                toStandardSchemaV1(
                  Type.Optional(
                    Type.String({
                      default:
                        'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
                    }),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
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
                toStandardSchemaV1(
                  Type.Optional(
                    Type.Object(
                      {
                        fields: Type.Optional(
                          Type.Array(
                            Type.Optional(
                              Type.Object(
                                {
                                  name: Type.Optional(
                                    Type.String({
                                      description: 'Criteria name',
                                      default: 'orderType',
                                    }),
                                  ),
                                  type: Type.Optional(
                                    Type.String({
                                      description: 'Criteria type',
                                      default: 'string',
                                    }),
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
                            description:
                              "If the custom price should use the user's e-mail to validate it",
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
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
                toStandardSchemaV1(
                  Type.Optional(
                    Type.Object(
                      {
                        fields: Type.Optional(
                          Type.Array(
                            Type.Optional(
                              Type.Object(
                                {
                                  name: Type.Optional(
                                    Type.String({
                                      description: 'Criteria name',
                                      default: 'orderType',
                                    }),
                                  ),
                                  type: Type.Optional(
                                    Type.String({
                                      description: 'Criteria type',
                                      default: 'string',
                                    }),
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
                            description:
                              "If the custom price should use the user's e-mail to validate it",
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
