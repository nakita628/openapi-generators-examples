import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  describeRoute({
    description:
      '__Activity name:__ GetAdditionalTaxliabilityByLicensePlateNumber\n\nThis endpoint allows the user to acquire values for specific properties in the company car resource. This endpoint will require a license plate number (vehicle registration number), and will return aggregated data based on its RDW-registration.\n',
    operationId: 'GetAdditionalTaxliabilityByLicensePlateNumber',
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
                      Schema.NullOr(
                        Schema.Struct({
                          additionalTaxLiabilityGroup: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt32()).annotate({
                                    jsonSchemaExamples: [1],
                                    readOnly: false,
                                  }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 0, {
                                      expected: 'a string of at least 0 characters',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 100, {
                                      expected: 'a string of at most 100 characters',
                                    }),
                                  ).annotate({
                                    jsonSchemaExamples: ['Standaard tarief (25% tot 2017)'],
                                    readOnly: true,
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'Indicates what additional tax liability percentage (bijtelling) should be used for calculating the tax liabiltiy in the payroll process.\n',
                            }),
                          ),
                          dateOfFirstAdmission: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description:
                                'First day of admission for the vehicle (datum eerste toelating). ',
                              jsonSchemaExamples: ['2018-01-01'],
                              readOnly: false,
                            }),
                          ),
                          licensePlateNumber: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 0, {
                                expected: 'a string of at least 0 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 15, {
                                expected: 'a string of at most 15 characters',
                              }),
                            ).annotate({
                              description:
                                'Vehicle registration (license plate of the vehicle). The number should be provided with or without any hyphens (-).\n',
                              jsonSchemaExamples: ['GP586D'],
                              readOnly: false,
                            }),
                          ),
                          valueForTaxPurposes: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0.01),
                              Schema.isLessThanOrEqualTo(999999.99),
                            ).annotate({
                              description:
                                'The value of the vehicle for tax purposes. This field may only be NULL if a reason for no additional tax liability (reden voor geen bijtelling) is provided.\n',
                              jsonSchemaExamples: [20000],
                              readOnly: false,
                            }),
                          ),
                        }),
                      ),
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
    summary: 'Acquire the additional tax liability by the license plate number (company car)',
    tags: ['Fiscal company car'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ licensePlateNumber: Schema.String })),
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
