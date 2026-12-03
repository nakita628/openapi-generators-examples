import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                      content: v.partial(
                        v.object({
                          contactInformation: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  emailAddress: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                                      ),
                                      v.maxCodePoints(255),
                                    ),
                                    v.description('The e-mail address of the user.'),
                                    v.metadata({ examples: ['info@loket.nl'], readOnly: true }),
                                  ),
                                  phoneNumber: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(15)),
                                    ),
                                    v.description('The phone number of the user.'),
                                    v.metadata({ examples: ['+31 13-1234567'], readOnly: false }),
                                  ),
                                  placeOfEmployment: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)),
                                    ),
                                    v.description(
                                      'The place of employment (standplaats) for the user.',
                                    ),
                                    v.metadata({ examples: ['Amsterdam office'], readOnly: false }),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          personalDetails: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  firstName: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(28))),
                                    v.description('The first name of the user'),
                                    v.metadata({ examples: ['Susan'], readOnly: false }),
                                  ),
                                  initials: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(6)),
                                    v.description('The initials of the user'),
                                    v.metadata({ examples: ['S.L.'], readOnly: false }),
                                  ),
                                  lastName: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(25)),
                                    v.description('The last name of the user'),
                                    v.metadata({ examples: ['Bergen'], readOnly: false }),
                                  ),
                                  prefix: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
                                    v.description('The prefix of the user'),
                                    v.metadata({ examples: ['van'], readOnly: false }),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          photo: v.pipe(
                            v.nullable(v.pipe(v.string(), v.url())),
                            v.description(
                              'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                            ),
                            v.metadata({
                              examples: ['https://api.loket.nl/v2/user/photo/{version}'],
                              readOnly: true,
                            }),
                          ),
                          user: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  userCustomSpecifiedRole: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                                    v.description('Further specification of the user role.\n'),
                                    v.metadata({
                                      examples: ['Secretariaat medewerker'],
                                      readOnly: false,
                                    }),
                                  ),
                                  userSpecifiedRole: v.pipe(
                                    v.nullable(
                                      v.partial(
                                        v.object({
                                          key: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                            ),
                                            v.metadata({ examples: [3], readOnly: false }),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.string(), v.maxCodePoints(50)),
                                            v.metadata({
                                              examples: ['Salarisadministrateur'],
                                              readOnly: true,
                                            }),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('The Role which the user has specified.'),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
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
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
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
                  v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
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
      summary: 'Get current user',
      tags: ['User'],
    }),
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
                      content: v.partial(
                        v.object({
                          contactInformation: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  emailAddress: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                                      ),
                                      v.maxCodePoints(255),
                                    ),
                                    v.description('The e-mail address of the user.'),
                                    v.metadata({ examples: ['info@loket.nl'], readOnly: true }),
                                  ),
                                  phoneNumber: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(15)),
                                    ),
                                    v.description('The phone number of the user.'),
                                    v.metadata({ examples: ['+31 13-1234567'], readOnly: false }),
                                  ),
                                  placeOfEmployment: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)),
                                    ),
                                    v.description(
                                      'The place of employment (standplaats) for the user.',
                                    ),
                                    v.metadata({ examples: ['Amsterdam office'], readOnly: false }),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          personalDetails: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  firstName: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(28))),
                                    v.description('The first name of the user'),
                                    v.metadata({ examples: ['Susan'], readOnly: false }),
                                  ),
                                  initials: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(6)),
                                    v.description('The initials of the user'),
                                    v.metadata({ examples: ['S.L.'], readOnly: false }),
                                  ),
                                  lastName: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(25)),
                                    v.description('The last name of the user'),
                                    v.metadata({ examples: ['Bergen'], readOnly: false }),
                                  ),
                                  prefix: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
                                    v.description('The prefix of the user'),
                                    v.metadata({ examples: ['van'], readOnly: false }),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          photo: v.pipe(
                            v.nullable(v.pipe(v.string(), v.url())),
                            v.description(
                              'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                            ),
                            v.metadata({
                              examples: ['https://api.loket.nl/v2/user/photo/{version}'],
                              readOnly: true,
                            }),
                          ),
                          user: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  userCustomSpecifiedRole: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                                    v.description('Further specification of the user role.\n'),
                                    v.metadata({
                                      examples: ['Secretariaat medewerker'],
                                      readOnly: false,
                                    }),
                                  ),
                                  userSpecifiedRole: v.pipe(
                                    v.nullable(
                                      v.partial(
                                        v.object({
                                          key: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                            ),
                                            v.metadata({ examples: [3], readOnly: false }),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.string(), v.maxCodePoints(50)),
                                            v.metadata({
                                              examples: ['Salarisadministrateur'],
                                              readOnly: true,
                                            }),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('The Role which the user has specified.'),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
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
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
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
                  v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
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
      summary: 'Edit current user',
      tags: ['User'],
    }),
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
                      content: v.partial(
                        v.object({
                          employmentFilter: v.partial(
                            v.object({
                              filterOnAdministrations: v.array(
                                v.nullable(
                                  v.partial(
                                    v.object({
                                      key: v.pipe(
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
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              filterOnDepartments: v.array(
                                v.nullable(
                                  v.partial(
                                    v.object({
                                      key: v.pipe(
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
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              filterOnEmployedStatus: v.pipe(
                                v.picklist([
                                  'AllEmployments',
                                  'ActiveEmployments',
                                  'ActiveAndFutureEmployments',
                                  'ActiveAndHistoricEmployments',
                                ]),
                                v.description(
                                  'Filter on the employedStatus, based on the start and end date of the employment.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              filterOnOnCallEmployment: v.pipe(
                                v.nullable(v.boolean()),
                                v.description(
                                  'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                                ),
                              ),
                            }),
                          ),
                        }),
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
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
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
                  v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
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
      summary: 'Get user filter settings',
      tags: ['User filter settings'],
    }),
    validator('param', v.object({ employerId: v.string() })),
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
                      content: v.partial(
                        v.object({
                          employmentFilter: v.partial(
                            v.object({
                              filterOnAdministrations: v.array(
                                v.nullable(
                                  v.partial(
                                    v.object({
                                      key: v.pipe(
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
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              filterOnDepartments: v.array(
                                v.nullable(
                                  v.partial(
                                    v.object({
                                      key: v.pipe(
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
                                          readOnly: false,
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              filterOnEmployedStatus: v.pipe(
                                v.picklist([
                                  'AllEmployments',
                                  'ActiveEmployments',
                                  'ActiveAndFutureEmployments',
                                  'ActiveAndHistoricEmployments',
                                ]),
                                v.description(
                                  'Filter on the employedStatus, based on the start and end date of the employment.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              filterOnOnCallEmployment: v.pipe(
                                v.nullable(v.boolean()),
                                v.description(
                                  'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                                ),
                              ),
                            }),
                          ),
                        }),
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
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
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
                  v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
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
      summary: 'Edit the user filter settings',
      tags: ['User filter settings'],
    }),
    validator('param', v.object({ employerId: v.string() })),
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
    '/user/photo',
    describeRoute({
      description:
        '__Activity name :__ GetUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
      operationId: 'GetUserPhotoByToken',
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
      summary: 'Photo of an user',
      tags: ['User'],
    }),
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
      summary: 'Post user photo',
      tags: ['User'],
    }),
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
      summary: 'Delete user photo',
      tags: ['User'],
    }),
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
