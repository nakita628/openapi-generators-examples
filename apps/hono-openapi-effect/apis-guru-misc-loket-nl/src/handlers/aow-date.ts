import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const aowDateHandler = new Hono().get(
  '/aowDate',
  describeRoute({
    description:
      '__Activity name:__ GetAowDateByDateOfBirth\n\nThis endpoint allows the user to acquire the AOW date of an employee.\n',
    operationId: 'GetAowDateByDateOfBirth',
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
                          aowDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description:
                                'The date when, according to Dutch law, the person has the right to a state pension. The value is generated by the system based on the date of birth.',
                              jsonSchemaExamples: ['2062-08-21'],
                              readOnly: true,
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
    summary: 'Acquire the AOW date',
    tags: ['AOW date'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        dateOfBirth: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
