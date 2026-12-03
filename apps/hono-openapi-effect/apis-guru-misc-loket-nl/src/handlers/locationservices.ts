import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ...Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        obsoleteDate: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                          ).annotate({
                            description:
                              'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                          }),
                        ),
                        resourceVersion: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The resource version of the object in the response',
                            jsonSchemaExamples: ['2018-12-31'],
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'The version of the resource' }).fields,
                  ...Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description: 'Identifying code for the message',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Describes the message',
                              jsonSchemaExamples: ['<some warning>'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                              description:
                                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                              jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                            }),
                          ),
                          properties: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'An array that can contain additional information',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                              jsonSchemaExamples: ['Warning'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }).annotate({
                    description:
                      'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                  }).fields,
                  ...Schema.Struct({
                    content: Schema.optionalKey(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 24, {
                              expected: 'a string of at most 24 characters',
                            }),
                          ).annotate({
                            description: 'City of the address',
                            jsonSchemaExamples: ['Leiden'],
                            readOnly: false,
                          }),
                        ),
                        coordinates: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Struct({
                              latitude: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'Lattitude of the location',
                                  jsonSchemaExamples: [51.62132245],
                                  readOnly: true,
                                }),
                              ),
                              longitude: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'Longitude of the location',
                                  jsonSchemaExamples: [5.55417593],
                                  readOnly: true,
                                }),
                              ),
                            }),
                          ).annotate({ readOnly: true }),
                        ),
                        houseNumber: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description: 'House number of the address',
                            jsonSchemaExamples: [12],
                            readOnly: false,
                          }),
                        ),
                        postalCode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 9, {
                              expected: 'a string of at most 9 characters',
                            }),
                          ).annotate({
                            description: 'The postal code of the address',
                            jsonSchemaExamples: ['1234AA'],
                            readOnly: false,
                          }),
                        ),
                        province: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Struct({
                              key: Schema.optionalKey(
                                Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                                  description:
                                    'The key for the province. Posible values can be aquired via the metadata endpoint',
                                  jsonSchemaExamples: [1],
                                  readOnly: false,
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ),
                                ).annotate({
                                  description:
                                    'The name of the province. Only the Dutch provices are supported and not translated',
                                  jsonSchemaExamples: ['Noord-Holland'],
                                  readOnly: true,
                                }),
                              ),
                            }),
                          ).annotate({ description: 'A Dutch province' }),
                        ),
                        street: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 24, {
                              expected: 'a string of at most 24 characters',
                            }),
                          ).annotate({
                            description: 'Streetname of the address',
                            jsonSchemaExamples: ['Voordijk'],
                            readOnly: false,
                          }),
                        ),
                      }),
                    ),
                  }).fields,
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ...Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        obsoleteDate: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                          ).annotate({
                            description:
                              'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                          }),
                        ),
                        resourceVersion: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The resource version of the object in the response',
                            jsonSchemaExamples: ['2018-12-31'],
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'The version of the resource' }).fields,
                  ...Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description: 'Identifying code for the message',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Describes the message',
                              jsonSchemaExamples: ['Invalid value for <field>'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                              description:
                                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                              jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                            }),
                          ),
                          properties: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'An array that can contain additional information',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                              jsonSchemaExamples: ['BrokenBusinessRule'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }).annotate({
                    description:
                      'a broken business rule indacateds that the given payload is not valide',
                  }).fields,
                  ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Authorization has been denied for this request.'],
                    }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        postalCode: Schema.String,
        houseNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
