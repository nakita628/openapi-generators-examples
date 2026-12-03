import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        version: v.partial(
                          v.object({
                            obsoleteDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              ),
                            ),
                            resourceVersion: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The resource version of the object in the response'),
                              v.metadata({ examples: ['2018-12-31'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    v.description('The version of the resource'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        messages: v.array(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Identifying code for the message'),
                                v.metadata({ examples: [12] }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('Describes the message'),
                                v.metadata({ examples: ['<some warning>'] }),
                              ),
                              id: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                    ),
                                  ),
                                ),
                                v.description(
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                ),
                                v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                              ),
                              properties: v.pipe(
                                v.array(v.string()),
                                v.description('An array that can contain additional information'),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                ),
                                v.metadata({ examples: ['Warning'] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    ),
                  ),
                  v.partial(
                    v.object({
                      _embedded: v.array(
                        v.partial(
                          v.object({
                            activity: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('name of the activity'),
                              v.metadata({ examples: ['GetEmployersByUserId'], readOnly: true }),
                            ),
                            allowedRoles: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    description: v.pipe(
                                      v.pipe(v.string(), v.maxCodePoints(50)),
                                      v.description('description of the role'),
                                      v.metadata({ examples: ['Provider'], readOnly: true }),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                        ),
                                        v.regex(
                                          /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                        ),
                                      ),
                                      v.description(
                                        'The unique identifier of an object (GUID/UUID)',
                                      ),
                                      v.metadata({
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                              ),
                            ),
                            displayName: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('description of the activity'),
                              v.metadata({ examples: ['Lijst werkgevers'], readOnly: true }),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                                v.regex(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ),
                              v.description('The unique identifier of an object (GUID/UUID)'),
                              v.metadata({
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            requiredEmployerModules: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    description: v.pipe(
                                      v.pipe(v.string(), v.maxCodePoints(50)),
                                      v.description(
                                        'description of the authorization (recht in loket)',
                                      ),
                                      v.metadata({
                                        examples: ['Personeelsregistratie'],
                                        readOnly: true,
                                      }),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                        ),
                                        v.regex(
                                          /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                        ),
                                      ),
                                      v.description(
                                        'The unique identifier of an object (GUID/UUID)',
                                      ),
                                      v.metadata({
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                              ),
                            ),
                            requiredUserAuthorizations: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    availableForEmployerUser: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Indicates if the authorization is available for an employer user',
                                      ),
                                      v.metadata({ examples: [true], readOnly: true }),
                                    ),
                                    description: v.pipe(
                                      v.pipe(v.string(), v.maxCodePoints(50)),
                                      v.description(
                                        'description of the authorization (recht in loket)',
                                      ),
                                      v.metadata({
                                        examples: ['Beheren dienstverbanden'],
                                        readOnly: true,
                                      }),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                        ),
                                        v.regex(
                                          /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                        ),
                                      ),
                                      v.description(
                                        'The unique identifier of an object (GUID/UUID)',
                                      ),
                                      v.metadata({
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        version: v.partial(
                          v.object({
                            obsoleteDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              ),
                            ),
                            resourceVersion: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The resource version of the object in the response'),
                              v.metadata({ examples: ['2018-12-31'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    v.description('The version of the resource'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        messages: v.array(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Identifying code for the message'),
                                v.metadata({ examples: [12] }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('Describes the message'),
                                v.metadata({ examples: ['Invalid value for <field>'] }),
                              ),
                              id: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                    ),
                                  ),
                                ),
                                v.description(
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                ),
                                v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                              ),
                              properties: v.pipe(
                                v.array(v.string()),
                                v.description('An array that can contain additional information'),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                ),
                                v.metadata({ examples: ['BrokenBusinessRule'] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'a broken business rule indacateds that the given payload is not valide',
                    ),
                  ),
                  v.partial(v.object({ content: v.partial(v.object({})) })),
                ]),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Authorization has been denied for this request.'] }),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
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
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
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
            'image/jpeg': { schema: resolver(v.file()) },
            'image/jpg': { schema: resolver(v.file()) },
            'image/png': { schema: resolver(v.file()) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Authorization has been denied for this request.'] }),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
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
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
