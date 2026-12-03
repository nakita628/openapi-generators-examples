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

export const locationservicesHandler = new Hono().get(
  '/locationservices/address',
  describeRoute({
    description:
      '__Activity name :__  GetAddressyByPostalCodeAndHouseNumber <br/> Acquire the address for a combination of `postalCode` and `houseNumber`.  Only Dutch addresses are supported. Both the postalCode and houseNumber have to be specified as query parameters to perform a succesful call to this endpoint. The city and street name returned by this endpoint are according to the nen standard     <br/>\n',
    operationId: 'GetAddressByPostalCodeAndHouseNumber',
    responses: {
      '200': {
        content: {
          'application/json;version=2018-01-01': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['<some warning>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['Warning'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    },
                  ),
                  Type.Object({
                    content: Type.Optional(
                      Type.Object({
                        city: Type.Optional(
                          Type.String({
                            maxLength: 24,
                            description: 'City of the address',
                            examples: ['Leiden'],
                            readOnly: false,
                          }),
                        ),
                        coordinates: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                latitude: Type.Optional(
                                  Type.Number({
                                    description: 'Lattitude of the location',
                                    examples: [51.62132245],
                                    readOnly: true,
                                  }),
                                ),
                                longitude: Type.Optional(
                                  Type.Number({
                                    description: 'Longitude of the location',
                                    examples: [5.55417593],
                                    readOnly: true,
                                  }),
                                ),
                              },
                              { readOnly: true },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        houseNumber: Type.Optional(
                          Type.Integer({
                            description: 'House number of the address',
                            examples: [12],
                            readOnly: false,
                          }),
                        ),
                        postalCode: Type.Optional(
                          Type.String({
                            maxLength: 9,
                            description: 'The postal code of the address',
                            examples: ['1234AA'],
                            readOnly: false,
                          }),
                        ),
                        province: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                key: Type.Optional(
                                  Type.Union([
                                    Type.Integer({
                                      description:
                                        'The key for the province. Posible values can be aquired via the metadata endpoint',
                                      examples: [1],
                                      readOnly: false,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                value: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      maxLength: 50,
                                      description:
                                        'The name of the province. Only the Dutch provices are supported and not translated',
                                      examples: ['Noord-Holland'],
                                      readOnly: true,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'A Dutch province' },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        street: Type.Optional(
                          Type.String({
                            maxLength: 24,
                            description: 'Streetname of the address',
                            examples: ['Voordijk'],
                            readOnly: false,
                          }),
                        ),
                      }),
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['Invalid value for <field>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['BrokenBusinessRule'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    },
                  ),
                  Type.Object({ content: Type.Optional(Type.Object({})) }),
                ]),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({ examples: ['Authorization has been denied for this request.'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
    tags: ['Address'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        postalCode: Type.String(),
        houseNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
