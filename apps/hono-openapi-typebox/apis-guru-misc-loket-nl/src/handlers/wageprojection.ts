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
                          collectiveLaborAgreement: Type.Optional(
                            Type.Object({
                              baseForCalculation: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    baseType: Type.Optional(
                                      Type.Object({
                                        key: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The number for the base type\n\n  0 = nvt\n\n  1\t=\tVakantiebijslag\n  \n  2\t=\tExtra periode salaris\n',
                                            examples: [1],
                                            readOnly: true,
                                          }),
                                        ),
                                        value: Type.Optional(
                                          Type.String({
                                            maxLength: 14,
                                            description: 'The description baseType\n',
                                            examples: ['Vakantiebijslag'],
                                            readOnly: true,
                                          }),
                                        ),
                                      }),
                                    ),
                                    description: Type.Optional(
                                      Type.String({
                                        maxLength: 50,
                                        examples: ['vakantie toeslag'],
                                        readOnly: true,
                                      }),
                                    ),
                                    key: Type.Optional(
                                      Type.Union([
                                        Type.Integer({
                                          description: 'The key for the baseForCalculation',
                                          examples: [1],
                                          readOnly: true,
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    percentage: Type.Optional(
                                      Type.Number({
                                        minimum: 0.000001,
                                        maximum: 999.999999,
                                        description: 'The percentage',
                                        examples: [8],
                                        readOnly: true,
                                      }),
                                    ),
                                    resultPayrollComponent: Type.Optional(
                                      Type.Object(
                                        {
                                          description: Type.Optional(
                                            Type.String({
                                              maxLength: 14,
                                              description:
                                                'The description of the payroll component\n',
                                              examples: ['Output, VAKANTIE TOESL'],
                                              readOnly: true,
                                            }),
                                          ),
                                          key: Type.Optional(
                                            Type.Integer({
                                              description:
                                                'The number for the payroll component. This number has meaning to payroll professionals using Loket.nl who often know many of them by heart.\n',
                                              examples: [82],
                                              readOnly: true,
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'A payroll component. These components are the core of the wage calculation software.\n`payrollComponents` is a metadata field within the payroll administration, loonmodel and cao context. Possible values can be managed by the user.\n',
                                        },
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              employments: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    id: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        pattern:
                                          '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  maxLength: 70,
                                  description: 'Name of the company',
                                  examples: ['Voorbeeld B.V.'],
                                  readOnly: true,
                                }),
                              ),
                              nextYear: Type.Optional(
                                Type.Object({
                                  available: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Are next payroll years values available yes or no ?',
                                      readOnly: true,
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Union([
                                      Type.Object({
                                        key: Type.Optional(
                                          Type.Integer({
                                            description: 'The key for the status of the values',
                                            examples: [1],
                                            readOnly: true,
                                          }),
                                        ),
                                        value: Type.Optional(
                                          Type.String({
                                            maxLength: 50,
                                            description: 'The status of the values',
                                            examples: ['Definitive'],
                                            readOnly: true,
                                          }),
                                        ),
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  year: Type.Optional(
                                    Type.Integer({
                                      description: 'The year for which the numbers are available',
                                      examples: [2017],
                                      readOnly: true,
                                    }),
                                  ),
                                }),
                              ),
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
                      Type.String({
                        examples: ['Authorization has been denied for this request.'],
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
      summary: 'Wage projection Collective labor agreements defaults',
      tags: ['Wage projection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collectiveLaborAgreementId: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
          orderBy: Type.Optional(
            Type.String({
              pattern: '^-?\\w+(,-?\\w+)*$',
              examples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Type.Optional(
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
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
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
          authorization: Type.String({
            pattern: '^Bearer\\s[\\w-]+$',
            examples: ['Bearer <TOKEN>'],
          }),
          accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        currentPage: Type.Optional(
                          Type.Integer({
                            description: 'Current page returned in the response',
                            examples: [2],
                          }),
                        ),
                        pageSize: Type.Optional(
                          Type.Integer({
                            description: 'Number of records in the response',
                            examples: [250],
                          }),
                        ),
                        totalPages: Type.Optional(
                          Type.Integer({ description: 'Number of pages available', examples: [3] }),
                        ),
                        totalSize: Type.Optional(
                          Type.Integer({
                            description:
                              'Total number of records, taking into account the given filter.',
                            examples: [650],
                          }),
                        ),
                      },
                      { description: 'data to be used for paging' },
                    ),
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
                      _embedded: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                pattern:
                                  '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                description: 'The unique identifier of an object (GUID/UUID)',
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                maxLength: 70,
                                description: 'Name of the company',
                                examples: ['Voorbeeld B.V.'],
                                readOnly: false,
                              }),
                            ),
                          }),
                        ),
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
                      Type.String({
                        examples: ['Authorization has been denied for this request.'],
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
      summary: 'List of collective labor agreements (CLA)',
      tags: ['Wage projection'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
          orderBy: Type.Optional(
            Type.String({
              pattern: '^-?\\w+(,-?\\w+)*$',
              examples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Type.Optional(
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
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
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
          authorization: Type.String({
            pattern: '^Bearer\\s[\\w-]+$',
            examples: ['Bearer <TOKEN>'],
          }),
          accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
