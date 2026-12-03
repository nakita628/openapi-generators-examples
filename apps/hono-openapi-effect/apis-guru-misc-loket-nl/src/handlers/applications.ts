import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                      _embedded: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            activity: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description: 'name of the activity',
                                jsonSchemaExamples: ['GetEmployersByUserId'],
                                readOnly: true,
                              }),
                            ),
                            allowedRoles: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  description: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 50, {
                                        expected: 'a string of at most 50 characters',
                                      }),
                                    ).annotate({
                                      description: 'description of the role',
                                      jsonSchemaExamples: ['Provider'],
                                      readOnly: true,
                                    }),
                                  ),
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
                                }),
                              ).annotate({
                                description:
                                  'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                              }),
                            ),
                            displayName: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description: 'description of the activity',
                                jsonSchemaExamples: ['Lijst werkgevers'],
                                readOnly: true,
                              }),
                            ),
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
                            requiredEmployerModules: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  description: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 50, {
                                        expected: 'a string of at most 50 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'description of the authorization (recht in loket)',
                                      jsonSchemaExamples: ['Personeelsregistratie'],
                                      readOnly: true,
                                    }),
                                  ),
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
                                }),
                              ).annotate({
                                description:
                                  'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                              }),
                            ),
                            requiredUserAuthorizations: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  availableForEmployerUser: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Indicates if the authorization is available for an employer user',
                                      jsonSchemaExamples: [true],
                                      readOnly: true,
                                    }),
                                  ),
                                  description: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 50, {
                                        expected: 'a string of at most 50 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'description of the authorization (recht in loket)',
                                      jsonSchemaExamples: ['Beheren dienstverbanden'],
                                      readOnly: true,
                                    }),
                                  ),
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
                                }),
                              ).annotate({
                                description:
                                  'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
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
      summary: 'Authorizations for the application',
      tags: ['Application'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()) }),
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
    '/applications/:applicationId/logo',
    describeRoute({
      description:
        '__Activity name :__ GetApplicationLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
      operationId: 'GetApplicationLogo',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/jpg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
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
      summary: 'Download the application logo',
      tags: ['Application'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()) }),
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
