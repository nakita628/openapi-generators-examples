import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      }),
                  ),
                  z.object({
                    content: z
                      .object({
                        contactInformation: z
                          .object({
                            emailAddress: z
                              .string()
                              .regex(
                                /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                              )
                              .max(255)
                              .meta({
                                description: 'The e-mail address of the user.',
                                examples: ['info@loket.nl'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            phoneNumber: z
                              .string()
                              .min(1)
                              .max(15)
                              .nullable()
                              .meta({
                                description: 'The phone number of the user.',
                                examples: ['+31 13-1234567'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            placeOfEmployment: z
                              .string()
                              .min(1)
                              .max(24)
                              .nullable()
                              .meta({
                                description: 'The place of employment (standplaats) for the user.',
                                examples: ['Amsterdam office'],
                                readOnly: false,
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ readOnly: false })
                          .exactOptional(),
                        personalDetails: z
                          .object({
                            firstName: z
                              .string()
                              .max(28)
                              .nullable()
                              .meta({
                                description: 'The first name of the user',
                                examples: ['Susan'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            initials: z
                              .string()
                              .max(6)
                              .meta({
                                description: 'The initials of the user',
                                examples: ['S.L.'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            lastName: z
                              .string()
                              .max(25)
                              .meta({
                                description: 'The last name of the user',
                                examples: ['Bergen'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            prefix: z
                              .string()
                              .max(10)
                              .nullable()
                              .meta({
                                description: 'The prefix of the user',
                                examples: ['van'],
                                readOnly: false,
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ readOnly: false })
                          .exactOptional(),
                        photo: z
                          .url()
                          .nullable()
                          .meta({
                            description:
                              'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                            examples: ['https://api.loket.nl/v2/user/photo/{version}'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        user: z
                          .object({
                            userCustomSpecifiedRole: z
                              .string()
                              .max(50)
                              .nullable()
                              .meta({
                                description: 'Further specification of the user role.\n',
                                examples: ['Secretariaat medewerker'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            userSpecifiedRole: z
                              .object({
                                key: z
                                  .int32()
                                  .meta({ examples: [3], readOnly: false })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .max(50)
                                  .meta({ examples: ['Salarisadministrateur'], readOnly: true })
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({ description: 'The Role which the user has specified.' })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ readOnly: false })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
                      z
                        .object({
                          version: z
                            .object({
                              obsoleteDate: z.iso
                                .date()
                                .nullable()
                                .meta({
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                })
                                .exactOptional(),
                              resourceVersion: z.iso
                                .date()
                                .meta({
                                  description: 'The resource version of the object in the response',
                                  examples: ['2018-12-31'],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The version of the resource' }),
                    ),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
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
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      }),
                  ),
                  z.object({
                    content: z
                      .object({
                        contactInformation: z
                          .object({
                            emailAddress: z
                              .string()
                              .regex(
                                /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                              )
                              .max(255)
                              .meta({
                                description: 'The e-mail address of the user.',
                                examples: ['info@loket.nl'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            phoneNumber: z
                              .string()
                              .min(1)
                              .max(15)
                              .nullable()
                              .meta({
                                description: 'The phone number of the user.',
                                examples: ['+31 13-1234567'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            placeOfEmployment: z
                              .string()
                              .min(1)
                              .max(24)
                              .nullable()
                              .meta({
                                description: 'The place of employment (standplaats) for the user.',
                                examples: ['Amsterdam office'],
                                readOnly: false,
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ readOnly: false })
                          .exactOptional(),
                        personalDetails: z
                          .object({
                            firstName: z
                              .string()
                              .max(28)
                              .nullable()
                              .meta({
                                description: 'The first name of the user',
                                examples: ['Susan'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            initials: z
                              .string()
                              .max(6)
                              .meta({
                                description: 'The initials of the user',
                                examples: ['S.L.'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            lastName: z
                              .string()
                              .max(25)
                              .meta({
                                description: 'The last name of the user',
                                examples: ['Bergen'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            prefix: z
                              .string()
                              .max(10)
                              .nullable()
                              .meta({
                                description: 'The prefix of the user',
                                examples: ['van'],
                                readOnly: false,
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ readOnly: false })
                          .exactOptional(),
                        photo: z
                          .url()
                          .nullable()
                          .meta({
                            description:
                              'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                            examples: ['https://api.loket.nl/v2/user/photo/{version}'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        user: z
                          .object({
                            userCustomSpecifiedRole: z
                              .string()
                              .max(50)
                              .nullable()
                              .meta({
                                description: 'Further specification of the user role.\n',
                                examples: ['Secretariaat medewerker'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            userSpecifiedRole: z
                              .object({
                                key: z
                                  .int32()
                                  .meta({ examples: [3], readOnly: false })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .max(50)
                                  .meta({ examples: ['Salarisadministrateur'], readOnly: true })
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({ description: 'The Role which the user has specified.' })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ readOnly: false })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
                      z
                        .object({
                          version: z
                            .object({
                              obsoleteDate: z.iso
                                .date()
                                .nullable()
                                .meta({
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                })
                                .exactOptional(),
                              resourceVersion: z.iso
                                .date()
                                .meta({
                                  description: 'The resource version of the object in the response',
                                  examples: ['2018-12-31'],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The version of the resource' }),
                    ),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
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
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      }),
                  ),
                  z.object({
                    content: z
                      .object({
                        employmentFilter: z
                          .object({
                            filterOnAdministrations: z
                              .array(
                                z
                                  .object({
                                    key: z
                                      .uuid()
                                      .regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      )
                                      .meta({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      })
                                      .exactOptional(),
                                  })
                                  .nullable(),
                              )
                              .exactOptional(),
                            filterOnDepartments: z
                              .array(
                                z
                                  .object({
                                    key: z
                                      .uuid()
                                      .regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      )
                                      .meta({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      })
                                      .exactOptional(),
                                  })
                                  .nullable(),
                              )
                              .exactOptional(),
                            filterOnEmployedStatus: z
                              .enum([
                                'AllEmployments',
                                'ActiveEmployments',
                                'ActiveAndFutureEmployments',
                                'ActiveAndHistoricEmployments',
                              ])
                              .meta({
                                description:
                                  'Filter on the employedStatus, based on the start and end date of the employment.',
                                readOnly: false,
                              })
                              .exactOptional(),
                            filterOnOnCallEmployment: z
                              .boolean()
                              .nullable()
                              .meta({
                                description:
                                  'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
                      z
                        .object({
                          version: z
                            .object({
                              obsoleteDate: z.iso
                                .date()
                                .nullable()
                                .meta({
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                })
                                .exactOptional(),
                              resourceVersion: z.iso
                                .date()
                                .meta({
                                  description: 'The resource version of the object in the response',
                                  examples: ['2018-12-31'],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The version of the resource' }),
                    ),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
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
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ employerId: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      }),
                  ),
                  z.object({
                    content: z
                      .object({
                        employmentFilter: z
                          .object({
                            filterOnAdministrations: z
                              .array(
                                z
                                  .object({
                                    key: z
                                      .uuid()
                                      .regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      )
                                      .meta({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      })
                                      .exactOptional(),
                                  })
                                  .nullable(),
                              )
                              .exactOptional(),
                            filterOnDepartments: z
                              .array(
                                z
                                  .object({
                                    key: z
                                      .uuid()
                                      .regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      )
                                      .meta({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      })
                                      .exactOptional(),
                                  })
                                  .nullable(),
                              )
                              .exactOptional(),
                            filterOnEmployedStatus: z
                              .enum([
                                'AllEmployments',
                                'ActiveEmployments',
                                'ActiveAndFutureEmployments',
                                'ActiveAndHistoricEmployments',
                              ])
                              .meta({
                                description:
                                  'Filter on the employedStatus, based on the start and end date of the employment.',
                                readOnly: false,
                              })
                              .exactOptional(),
                            filterOnOnCallEmployment: z
                              .boolean()
                              .nullable()
                              .meta({
                                description:
                                  'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
                      z
                        .object({
                          version: z
                            .object({
                              obsoleteDate: z.iso
                                .date()
                                .nullable()
                                .meta({
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                })
                                .exactOptional(),
                              resourceVersion: z.iso
                                .date()
                                .meta({
                                  description: 'The resource version of the object in the response',
                                  examples: ['2018-12-31'],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The version of the resource' }),
                    ),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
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
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ employerId: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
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
            'image/jpeg': { schema: resolver(z.file()) },
            'image/jpg': { schema: resolver(z.file()) },
            'image/png': { schema: resolver(z.file()) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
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
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ content: z.object({}).exactOptional() }),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ content: z.object({}).exactOptional() }),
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
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
