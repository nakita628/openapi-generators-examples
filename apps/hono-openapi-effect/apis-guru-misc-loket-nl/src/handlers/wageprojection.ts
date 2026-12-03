import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const wageprojectionHandler = new Hono()
  .get(
    '/wageprojection/cladata/:collectiveLaborAgreementId',
    describeRoute({
      description:
        '__Activity name :__ GetClaDataForWageProjectionByCollectiveLaborAgreementId\n\nGet de configuration of a specific Collective labor agreement. This configuration (data) can then be used (as input) to perform a wage calculation or wage projection with.\n',
      operationId: 'GetClaDataForWageProjectionByCollectiveLaborAgreementId',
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
                          collectiveLaborAgreement: Schema.optionalKey(
                            Schema.Struct({
                              baseForCalculation: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    baseType: Schema.optionalKey(
                                      Schema.Struct({
                                        key: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt32()).annotate({
                                            description:
                                              'The number for the base type\n\n  0 = nvt\n\n  1\t=\tVakantiebijslag\n  \n  2\t=\tExtra periode salaris\n',
                                            jsonSchemaExamples: [1],
                                            readOnly: true,
                                          }),
                                        ),
                                        value: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length <= 14, {
                                              expected: 'a string of at most 14 characters',
                                            }),
                                          ).annotate({
                                            description: 'The description baseType\n',
                                            jsonSchemaExamples: ['Vakantiebijslag'],
                                            readOnly: true,
                                          }),
                                        ),
                                      }),
                                    ),
                                    description: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 50, {
                                          expected: 'a string of at most 50 characters',
                                        }),
                                      ).annotate({
                                        jsonSchemaExamples: ['vakantie toeslag'],
                                        readOnly: true,
                                      }),
                                    ),
                                    key: Schema.optionalKey(
                                      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate(
                                        {
                                          description: 'The key for the baseForCalculation',
                                          jsonSchemaExamples: [1],
                                          readOnly: true,
                                        },
                                      ),
                                    ),
                                    percentage: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(0.000001),
                                        Schema.isLessThanOrEqualTo(999.999999),
                                      ).annotate({
                                        description: 'The percentage',
                                        jsonSchemaExamples: [8],
                                        readOnly: true,
                                      }),
                                    ),
                                    resultPayrollComponent: Schema.optionalKey(
                                      Schema.Struct({
                                        description: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length <= 14, {
                                              expected: 'a string of at most 14 characters',
                                            }),
                                          ).annotate({
                                            description:
                                              'The description of the payroll component\n',
                                            jsonSchemaExamples: ['Output, VAKANTIE TOESL'],
                                            readOnly: true,
                                          }),
                                        ),
                                        key: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt32()).annotate({
                                            description:
                                              'The number for the payroll component. This number has meaning to payroll professionals using Loket.nl who often know many of them by heart.\n',
                                            jsonSchemaExamples: [82],
                                            readOnly: true,
                                          }),
                                        ),
                                      }).annotate({
                                        description:
                                          'A payroll component. These components are the core of the wage calculation software.\n`payrollComponents` is a metadata field within the payroll administration, loonmodel and cao context. Possible values can be managed by the user.\n',
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              employments: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isUUID(),
                                        Schema.isPattern(
                                          /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                        ),
                                      ).annotate({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        jsonSchemaExamples: [
                                          'b14acd0d-75d7-4fc8-8b22-4a3924585cab',
                                        ],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 70, {
                                    expected: 'a string of at most 70 characters',
                                  }),
                                ).annotate({
                                  description: 'Name of the company',
                                  jsonSchemaExamples: ['Voorbeeld B.V.'],
                                  readOnly: true,
                                }),
                              ),
                              nextYear: Schema.optionalKey(
                                Schema.Struct({
                                  available: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Are next payroll years values available yes or no ?',
                                      readOnly: true,
                                    }),
                                  ),
                                  status: Schema.optionalKey(
                                    Schema.NullOr(
                                      Schema.Struct({
                                        key: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt32()).annotate({
                                            description: 'The key for the status of the values',
                                            jsonSchemaExamples: [1],
                                            readOnly: true,
                                          }),
                                        ),
                                        value: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length <= 50, {
                                              expected: 'a string of at most 50 characters',
                                            }),
                                          ).annotate({
                                            description: 'The status of the values',
                                            jsonSchemaExamples: ['Definitive'],
                                            readOnly: true,
                                          }),
                                        ),
                                      }),
                                    ),
                                  ),
                                  year: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt32()).annotate({
                                      description: 'The year for which the numbers are available',
                                      jsonSchemaExamples: [2017],
                                      readOnly: true,
                                    }),
                                  ),
                                }),
                              ),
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
      summary: 'Wage projection Collective labor agreements defaults',
      tags: ['Wage projection'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectiveLaborAgreementId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cancellationPeriodTimeUnit.key eq 4'] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\w+(,-?\w+)*$/)).annotate({
              jsonSchemaExamples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [20] }),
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
  .get(
    '/wageprojection/collectivelaboragreements',
    describeRoute({
      description:
        '__Activity name :__ GetCollectiveLaborAgreementsByUserId\n\nGet a list of all collective labor agreements (CLA) accessible to the current user\n',
      operationId: 'GetCollectiveLaborAgreementsByUserId',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      currentPage: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Current page returned in the response',
                          jsonSchemaExamples: [2],
                        }),
                      ),
                      pageSize: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of records in the response',
                          jsonSchemaExamples: [250],
                        }),
                      ),
                      totalPages: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of pages available',
                          jsonSchemaExamples: [3],
                        }),
                      ),
                      totalSize: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Total number of records, taking into account the given filter.',
                          jsonSchemaExamples: [650],
                        }),
                      ),
                    }).annotate({ description: 'data to be used for paging' }).fields,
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
                      _embedded: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({
                                description: 'Name of the company',
                                jsonSchemaExamples: ['Voorbeeld B.V.'],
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
      summary: 'List of collective labor agreements (CLA)',
      tags: ['Wage projection'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cancellationPeriodTimeUnit.key eq 4'] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\w+(,-?\w+)*$/)).annotate({
              jsonSchemaExamples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [20] }),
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
