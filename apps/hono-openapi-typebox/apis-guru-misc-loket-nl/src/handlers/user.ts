import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      description: '__Activity name:__ GetUserByToken\n    \n\nProperties of the current user.\n',
      operationId: 'GetUserByToken',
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
                          contactInformation: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  emailAddress: Type.Optional(
                                    Type.String({
                                      pattern:
                                        "^((([a-z]|\\d|[!#\\$%&'\\*\\+\\-\\/=\\?\\^_`{\\|}~]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+(\\.([a-z]|\\d|[!#\\$%&'\\*\\+\\-\\/=\\?\\^_`{\\|}~]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+)*)|((\\x22)((((\\x20|\\x09)*(\\x0d\\x0a))?(\\x20|\\x09)+)?(([\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f]|\\x21|[\\x23-\\x5b]|[\\x5d-\\x7e]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])|(\\\\([\\x01-\\x09\\x0b\\x0c\\x0d-\\x7f]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]))))*(((\\x20|\\x09)*(\\x0d\\x0a))?(\\x20|\\x09)+)?(\\x22)))@((([a-z]|\\d|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])|(([a-z]|\\d|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])([a-z]|\\d|-||_|~|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])*([a-z]|\\d|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])))\\.)+(([a-z]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+|(([a-z]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+([a-z]+|\\d|-|\\.{0,1}|_|~|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])?([a-z]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])))$",
                                      maxLength: 255,
                                      description: 'The e-mail address of the user.',
                                      examples: ['info@loket.nl'],
                                      readOnly: true,
                                    }),
                                  ),
                                  phoneNumber: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 15,
                                        description: 'The phone number of the user.',
                                        examples: ['+31 13-1234567'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  placeOfEmployment: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 24,
                                        description:
                                          'The place of employment (standplaats) for the user.',
                                        examples: ['Amsterdam office'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { readOnly: false },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          personalDetails: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  firstName: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        maxLength: 28,
                                        description: 'The first name of the user',
                                        examples: ['Susan'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  initials: Type.Optional(
                                    Type.String({
                                      maxLength: 6,
                                      description: 'The initials of the user',
                                      examples: ['S.L.'],
                                      readOnly: false,
                                    }),
                                  ),
                                  lastName: Type.Optional(
                                    Type.String({
                                      maxLength: 25,
                                      description: 'The last name of the user',
                                      examples: ['Bergen'],
                                      readOnly: false,
                                    }),
                                  ),
                                  prefix: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        maxLength: 10,
                                        description: 'The prefix of the user',
                                        examples: ['van'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { readOnly: false },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          photo: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                                examples: ['https://api.loket.nl/v2/user/photo/{version}'],
                                readOnly: true,
                              }),
                              Type.Null(),
                            ]),
                          ),
                          user: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  userCustomSpecifiedRole: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        maxLength: 50,
                                        description: 'Further specification of the user role.\n',
                                        examples: ['Secretariaat medewerker'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  userSpecifiedRole: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Integer({ examples: [3], readOnly: false }),
                                          ),
                                          value: Type.Optional(
                                            Type.String({
                                              maxLength: 50,
                                              examples: ['Salarisadministrateur'],
                                              readOnly: true,
                                            }),
                                          ),
                                        },
                                        { description: 'The Role which the user has specified.' },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { readOnly: false },
                              ),
                              Type.Null(),
                            ]),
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
                    Type.Object({ _embedded: Type.Optional(Type.Array(Type.Object({}))) }),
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
      summary: 'Get current user',
      tags: ['User'],
    }),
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
  .put(
    '/user',
    describeRoute({
      description:
        '__Activity name:__ PutUserByToken\n    \n\nEdit some of the properties of the current user. Metadata can be acquired by adding /metadata to the path.\n',
      operationId: 'PutUserByToken',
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
                          contactInformation: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  emailAddress: Type.Optional(
                                    Type.String({
                                      pattern:
                                        "^((([a-z]|\\d|[!#\\$%&'\\*\\+\\-\\/=\\?\\^_`{\\|}~]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+(\\.([a-z]|\\d|[!#\\$%&'\\*\\+\\-\\/=\\?\\^_`{\\|}~]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+)*)|((\\x22)((((\\x20|\\x09)*(\\x0d\\x0a))?(\\x20|\\x09)+)?(([\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f]|\\x21|[\\x23-\\x5b]|[\\x5d-\\x7e]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])|(\\\\([\\x01-\\x09\\x0b\\x0c\\x0d-\\x7f]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]))))*(((\\x20|\\x09)*(\\x0d\\x0a))?(\\x20|\\x09)+)?(\\x22)))@((([a-z]|\\d|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])|(([a-z]|\\d|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])([a-z]|\\d|-||_|~|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])*([a-z]|\\d|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])))\\.)+(([a-z]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+|(([a-z]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])+([a-z]+|\\d|-|\\.{0,1}|_|~|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])?([a-z]|[\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF])))$",
                                      maxLength: 255,
                                      description: 'The e-mail address of the user.',
                                      examples: ['info@loket.nl'],
                                      readOnly: true,
                                    }),
                                  ),
                                  phoneNumber: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 15,
                                        description: 'The phone number of the user.',
                                        examples: ['+31 13-1234567'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  placeOfEmployment: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 24,
                                        description:
                                          'The place of employment (standplaats) for the user.',
                                        examples: ['Amsterdam office'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { readOnly: false },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          personalDetails: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  firstName: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        maxLength: 28,
                                        description: 'The first name of the user',
                                        examples: ['Susan'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  initials: Type.Optional(
                                    Type.String({
                                      maxLength: 6,
                                      description: 'The initials of the user',
                                      examples: ['S.L.'],
                                      readOnly: false,
                                    }),
                                  ),
                                  lastName: Type.Optional(
                                    Type.String({
                                      maxLength: 25,
                                      description: 'The last name of the user',
                                      examples: ['Bergen'],
                                      readOnly: false,
                                    }),
                                  ),
                                  prefix: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        maxLength: 10,
                                        description: 'The prefix of the user',
                                        examples: ['van'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { readOnly: false },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          photo: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                                examples: ['https://api.loket.nl/v2/user/photo/{version}'],
                                readOnly: true,
                              }),
                              Type.Null(),
                            ]),
                          ),
                          user: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  userCustomSpecifiedRole: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        maxLength: 50,
                                        description: 'Further specification of the user role.\n',
                                        examples: ['Secretariaat medewerker'],
                                        readOnly: false,
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  userSpecifiedRole: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Integer({ examples: [3], readOnly: false }),
                                          ),
                                          value: Type.Optional(
                                            Type.String({
                                              maxLength: 50,
                                              examples: ['Salarisadministrateur'],
                                              readOnly: true,
                                            }),
                                          ),
                                        },
                                        { description: 'The Role which the user has specified.' },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { readOnly: false },
                              ),
                              Type.Null(),
                            ]),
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
                    Type.Object({ _embedded: Type.Optional(Type.Array(Type.Object({}))) }),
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
      summary: 'Edit current user',
      tags: ['User'],
    }),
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
    '/user/filtersettings/:employerId',
    describeRoute({
      description:
        '__Activity name:__ GetUserFilterSettingsByEmployerId\n    \n\nThe User Filter settings for the current user for the employer. These settings are used by the backend to automaticaly filter the list of employments. \n',
      operationId: 'GetUserFilterSettingsByEmployerId',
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
                          employmentFilter: Type.Optional(
                            Type.Object({
                              filterOnAdministrations: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      key: Type.Optional(
                                        Type.String({
                                          format: 'uuid',
                                          pattern:
                                            '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                          description:
                                            'The unique identifier of an object (GUID/UUID)',
                                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              ),
                              filterOnDepartments: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      key: Type.Optional(
                                        Type.String({
                                          format: 'uuid',
                                          pattern:
                                            '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                          description:
                                            'The unique identifier of an object (GUID/UUID)',
                                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              ),
                              filterOnEmployedStatus: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('AllEmployments'),
                                    Type.Literal('ActiveEmployments'),
                                    Type.Literal('ActiveAndFutureEmployments'),
                                    Type.Literal('ActiveAndHistoricEmployments'),
                                  ],
                                  {
                                    description:
                                      'Filter on the employedStatus, based on the start and end date of the employment.',
                                    readOnly: false,
                                  },
                                ),
                              ),
                              filterOnOnCallEmployment: Type.Optional(
                                Type.Union([
                                  Type.Boolean({
                                    description:
                                      'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                                  }),
                                  Type.Null(),
                                ]),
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
                    Type.Object({ _embedded: Type.Optional(Type.Array(Type.Object({}))) }),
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
      summary: 'Get user filter settings',
      tags: ['User filter settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ employerId: Type.String() }))),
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
  .put(
    '/user/filtersettings/:employerId',
    describeRoute({
      description:
        '__Activity name:__ PutUserFilterSettingsByEmployerId\n    \n\nEdit the filter settings for the current user for the employer.\n\nMetadata can be acquired by adding /metadata to the path.\n',
      operationId: 'PutUserFilterSettingsByEmployerId',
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
                          employmentFilter: Type.Optional(
                            Type.Object({
                              filterOnAdministrations: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      key: Type.Optional(
                                        Type.String({
                                          format: 'uuid',
                                          pattern:
                                            '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                          description:
                                            'The unique identifier of an object (GUID/UUID)',
                                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              ),
                              filterOnDepartments: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      key: Type.Optional(
                                        Type.String({
                                          format: 'uuid',
                                          pattern:
                                            '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                          description:
                                            'The unique identifier of an object (GUID/UUID)',
                                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              ),
                              filterOnEmployedStatus: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('AllEmployments'),
                                    Type.Literal('ActiveEmployments'),
                                    Type.Literal('ActiveAndFutureEmployments'),
                                    Type.Literal('ActiveAndHistoricEmployments'),
                                  ],
                                  {
                                    description:
                                      'Filter on the employedStatus, based on the start and end date of the employment.',
                                    readOnly: false,
                                  },
                                ),
                              ),
                              filterOnOnCallEmployment: Type.Optional(
                                Type.Union([
                                  Type.Boolean({
                                    description:
                                      'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                                  }),
                                  Type.Null(),
                                ]),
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
                    Type.Object({ _embedded: Type.Optional(Type.Array(Type.Object({}))) }),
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
      summary: 'Edit the user filter settings',
      tags: ['User filter settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ employerId: Type.String() }))),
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
    '/user/photo',
    describeRoute({
      description:
        '__Activity name :__ GetUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
      operationId: 'GetUserPhotoByToken',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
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
      summary: 'Photo of an user',
      tags: ['User'],
    }),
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
  .post(
    '/user/photo',
    describeRoute({
      description:
        '__Activity name :__ PostUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
      operationId: 'PostUserPhotoByToken',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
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
      summary: 'Post user photo',
      tags: ['User'],
    }),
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
  .delete(
    '/user/photo',
    describeRoute({
      description:
        '__Activity name :__ DeleteUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
      operationId: 'DeleteUserPhotoByToken',
      responses: {
        '200': {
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
      summary: 'Delete user photo',
      tags: ['User'],
    }),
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
