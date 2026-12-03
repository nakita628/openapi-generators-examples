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

export const applicationsHandler = new Hono()
  .get(
    '/applications/:applicationId/authorizations',
    describeRoute({
      description:
        '__Activity name :__ GetApplicationAuthorizationsByApplicationId\n\nGet the authorizations of the application.\nWe expose which activities are accessable by the application and which "rechten" and "producten" are required for the user/employer to enable those activities.\n',
      operationId: 'GetApplicationAuthorizationsByApplicationId',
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
                      _embedded: Type.Optional(
                        Type.Array(
                          Type.Object({
                            activity: Type.Optional(
                              Type.String({
                                maxLength: 50,
                                description: 'name of the activity',
                                examples: ['GetEmployersByUserId'],
                                readOnly: true,
                              }),
                            ),
                            allowedRoles: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'description of the role',
                                      examples: ['Provider'],
                                      readOnly: true,
                                    }),
                                  ),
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
                                }),
                                {
                                  description:
                                    'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                                },
                              ),
                            ),
                            displayName: Type.Optional(
                              Type.String({
                                maxLength: 50,
                                description: 'description of the activity',
                                examples: ['Lijst werkgevers'],
                                readOnly: true,
                              }),
                            ),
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
                            requiredEmployerModules: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description:
                                        'description of the authorization (recht in loket)',
                                      examples: ['Personeelsregistratie'],
                                      readOnly: true,
                                    }),
                                  ),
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
                                }),
                                {
                                  description:
                                    'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                                },
                              ),
                            ),
                            requiredUserAuthorizations: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  availableForEmployerUser: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Indicates if the authorization is available for an employer user',
                                      examples: [true],
                                      readOnly: true,
                                    }),
                                  ),
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description:
                                        'description of the authorization (recht in loket)',
                                      examples: ['Beheren dienstverbanden'],
                                      readOnly: true,
                                    }),
                                  ),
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
                                }),
                                {
                                  description:
                                    'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
                                },
                              ),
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
      summary: 'Authorizations for the application',
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ applicationId: Type.String({ format: 'uuid' }) })),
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
    '/applications/:applicationId/logo',
    describeRoute({
      description:
        '__Activity name :__ GetApplicationLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
      operationId: 'GetApplicationLogo',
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
      summary: 'Download the application logo',
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ applicationId: Type.String({ format: 'uuid' }) })),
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
