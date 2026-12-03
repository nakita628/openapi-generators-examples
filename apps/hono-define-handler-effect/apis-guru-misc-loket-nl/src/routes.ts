import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getAchmeainsurancecontractsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentagesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ achmeaInsuranceContractId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getAowDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dateOfBirth: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getApplicationsApplicationIdAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getApplicationsApplicationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getChamberofcommerceChamberOfCommerceNumberCompanyinformationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chamberOfCommerceNumber: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getDatanewbusinessFunctionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getDatanewbusinessTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getLocationservicesAddressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      postalCode: Schema.String,
      houseNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationSetId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationSetId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersAuthorizationsetsAuthorizationsetidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authorizationsetid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ authorizationSetId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmailidentitiesEmailIdentityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ emailIdentityId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const postProvidersEmailidentitiesEmailIdentityIdSendtestemailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ emailIdentityId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersAnnouncementsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        action: Schema.Literal('markAsRead').annotate({
          description: 'The action to perform on the announcement',
          readOnly: false,
        }),
        id: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
        ).annotate({
          description: 'The unique identifier of an object (GUID/UUID)',
          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
      }),
    ),
  ),
})

export const getProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ benefitInKindTypeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ benefitInKindTypeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ benefitInKindTypeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const patchProvidersEmployersConceptemployeesImportPayrollAdministrationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ payrollAdministrationId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    form: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
  })

export const getProvidersEmployersConceptemployeesMetadataPayrollAdministrationPayrollAdministrationIdPayScalePayscaleKeyPaygradePaygradeKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollAdministrationId: Schema.String.check(Schema.isUUID()),
        payscaleKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        paygradeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesMinimizedConceptEmployeeIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const putProvidersEmployersConceptemployeesMinimizedConceptEmployeeIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  },
)

export const getProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const postProvidersEmployersConceptemployeesConceptEmployeeIdAssessmentInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchProvidersEmployersConceptemployeesConceptEmployeeIdConvertToEmployeeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
        'x-validateonly': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
      }),
    ),
  })

export const putProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdAudittrailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.String,
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureReportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentPreviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        conceptEmployeeId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDossierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDossierHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ conceptEmployeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdSelfserviceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ conceptEmployeeId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        employeeId: Schema.String.check(Schema.isUUID()),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contractCodeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contractCodeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contractCodeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customFieldId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customFieldId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customFieldId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customHolidayId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customHolidayId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customHolidayId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersDepartmentsDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ departmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersDepartmentsDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ departmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ educationFurtherIndicationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ educationFurtherIndicationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ educationFurtherIndicationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ educationTypeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ educationTypeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ educationTypeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const deleteProvidersEmployersEmailidentitiesEmailIdentityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ emailIdentityId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const postProvidersEmployersEmailidentitiesEmailIdentityIdSendtestemailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ emailIdentityId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absencecontactHistoryId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absencecontactHistoryId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absencecontactHistoryId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absenceProgressId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absenceProgressId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absenceProgressId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogressHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const patchProvidersEmployersEmployeesAbsencesAbsenceIdCloseabsenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchProvidersEmployersEmployeesAbsencesAbsenceIdReopenabsenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ absenceId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ childId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ childId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ childId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contactId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contactId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contactId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employeeCustomFieldId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const putProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employeeCustomFieldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  },
)

export const deleteProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employeeCustomFieldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeEducationId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeEducationId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeEducationId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const patchProvidersEmployersEmployeesEmploymentsWageProposalsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ abpFundId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ abpFundId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ abpFundId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ attachmentOfEarningsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ attachmentOfEarningsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ attachmentOfEarningsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ baseforcalculationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ baseforcalculationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ baseforcalculationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ baseforemploymentfundcalculationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ baseforemploymentfundcalculationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ baseforemploymentfundcalculationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ benefitsanddeductionsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ benefitsanddeductionsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ benefitsanddeductionsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ benefitInKindId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ benefitInKindId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ benefitInKindId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyCarId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyCarId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyCarId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ costperhourId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ costPerHourId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ costperhourId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ costPerHourId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ costperhourId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ costPerHourId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentCustomFieldId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentCustomFieldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentCustomFieldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customNotificationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customNotificationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customNotificationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsDeclarationsProcessHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployeesEmploymentsDeclarationsReviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ declarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAttachmentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ declarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAudittrailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ declarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ deviatingAwfContributionId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ deviatingAwfContributionId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ deviatingAwfContributionId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ deviatingHourlyWageId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ deviatingHourlyWageId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ deviatingHourlyWageId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentFundId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentFundId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentFundId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ fiscalCompanyCarId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ fiscalCompanyCarId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ fiscalCompanyCarId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ fiscalPropertiesId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ fiscalPropertiesId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ fiscalPropertiesId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        healthcareInsuranceActConfigurationId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        healthcareInsuranceActConfigurationId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        healthcareInsuranceActConfigurationId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalAllocationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalAllocationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalAllocationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leaveId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leaveId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leaveId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leaveId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployeesEmploymentsLeaverequestsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ leaveRequestId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ leaveRequestId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationalEntityId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationalEntityId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationalEntityId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ otherPayrollVariablesId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ otherPayrollVariablesId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ otherPayrollVariablesId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ paymentInformationNonSepaId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ paymentInformationNonSepaId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ paymentInformationNonSepaId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ paymentInformationSepaId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ paymentInformationSepaId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ paymentInformationSepaId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        paymentInformationSepaSeparatePaymentId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        paymentInformationSepaSeparatePaymentId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        paymentInformationSepaSeparatePaymentId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollperioddataId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollperioddataId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollperioddataId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ pensionBenefitId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ pensionBenefitId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ pensionBenefitId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ protectedEarningsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ protectedEarningsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ protectedEarningsId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ socialSecurityBenefitId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ socialSecurityBenefitId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ socialSecurityBenefitId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ socialSecurityConfigurationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ socialSecurityConfigurationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ socialSecurityConfigurationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ wachtegeldenId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ wachtgeldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ wachtegeldenId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ wachtgeldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ wachtegeldenId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ wachtgeldId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ wageId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ wageId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ wageId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workinghoursId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workinghoursId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workinghoursId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearningsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearningsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKindHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKindHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycarsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycarsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdCorrectstartdateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhourHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        includeEstimation: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhourHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfieldsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfieldsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotificationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotificationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeclarationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywagesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywagesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdAudittrailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.String,
        employmentId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureReportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentPreviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdEmployeeprofileHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfundsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfundsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycarsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycarsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalpropertiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalpropertiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveDefaultsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveMetadataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveOverviewYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveProposedleavehoursHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        startDate: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/date/)).annotate({
            jsonSchemaExamples: ['2022-08-01'],
          }),
        ),
        endDate: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/date/)).annotate({
            jsonSchemaExamples: ['2022-08-07'],
          }),
        ),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavebalancesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepoliciesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepoliciesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          action: Schema.Literals(['link', 'unlink']).annotate({
            description: 'The action to perform.',
            readOnly: false,
          }),
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
          ).annotate({
            description: 'The unique identifier (GUID/UUID) of the leave policy',
            jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
            readOnly: false,
          }),
        }),
      ),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaverequestsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentitiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentitiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariablesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariablesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepaymentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepaymentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollSimulatorDataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperiodresultsYearYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsSummaryPayrollPeriodIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        payrollPeriodId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsPayrollrunIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        payrollrunId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefitsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefitsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearningsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearningsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdReinstateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefitsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefitsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdTerminateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateDefaultsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeldHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionBasedOnDefaultClaConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesheetYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghoursHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghoursHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employmentId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employmentId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const patchProvidersEmployersEmployeesSelfserviceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdAbsencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdAbsencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdAbsencesOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
        jsonSchemaExamples: ['2020-08-01'],
      }),
      endDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
        jsonSchemaExamples: ['2020-08-31'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdBenifyurlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdChangeaddressrequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdChangecontactinformationrequestHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmployeeIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdCitizenservicenumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployeesEmployeeIdCitizenservicenumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdCustomfieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdCustomfieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdEducationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdEducationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdEmploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdEmploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdOccupationaldisabilitiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmployeeIdPartnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdPartnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdPhotoVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employeeId: Schema.String.check(Schema.isUUID()),
      version: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployeesEmployeeIdRevokeEmployeeSelfServiceAccessHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmployeeIdSelfserviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employeeId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersFunctionsFunctionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersFunctionsFunctionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersLastmodifiedversionnumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ageBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ageBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ageBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ wageBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ wageBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ wageBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ yearsOfServiceBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ yearsOfServiceBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ yearsOfServiceBasedLeaveId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersLeavepoliciesLeavePolicyIdEmploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersLeavepoliciesLeavePolicyIdEmploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        action: Schema.Literals(['link', 'unlink']).annotate({
          description: 'The action to perform.',
          readOnly: false,
        }),
        id: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
        ).annotate({
          description: 'The unique identifier (GUID/UUID) of the employment',
          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
      }),
    ),
  ),
})

export const getProvidersEmployersMinimizedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const patchProvidersEmployersNotificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        action: Schema.Literal('markAsRead').annotate({
          description: 'The action to perform on the notification',
          readOnly: false,
        }),
        id: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
        ).annotate({
          description: 'The unique identifier of an object (GUID/UUID)',
          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
      }),
    ),
  ),
})

export const patchProvidersEmployersPayrollAdministrationsPayrollAdministrationIdMdvNotificationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ apgPensionDeclarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ apgPensionDeclarationId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.Literals(['confirm', 'cancel']).annotate({
            description: 'The action to perform on the apg pensiondeclaration',
            readOnly: false,
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['id'].every((key) => key in input))),
    ),
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdMessageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ apgPensionDeclarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdOverviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ apgPensionDeclarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdDownloadHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdErrorsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdExportAuditTrailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdResultsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportJournalNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportVoucherNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportDescription: Schema.optionalKey(Schema.String),
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportPeriodNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewperemploymentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportJournalNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportVoucherNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportDescription: Schema.optionalKey(Schema.String),
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportPeriodNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        reportDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdSendHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ journalrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersPayrolladministrationsPayrollrunsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        action: Schema.Literals(['confirm', 'cancel']).annotate({
          description: 'The action to perform on the payroll run',
          readOnly: false,
        }),
        id: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
        ).annotate({
          description: 'The unique identifier (GUID/UUID) of the payroll run.',
          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
      }),
    ),
  ),
})

export const getProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ noteId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsSepafilesSepafileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ sepafileId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        paymentType: Schema.Literals(['Other', 'Salary']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('Salary')),
        ),
        batchBooking: Schema.Literals(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('BtchBookgExclude')),
        ),
        requestedExecutionDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdBalanceSheetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdDefaultsetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdErrorsandwarningsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdJournalentriesperdistributionunitoverviewsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPaymentoverviewsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayrollcontrolregisterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayslipsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdResultsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdRunoverviewsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdSepafilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdTotalsepafileHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        paymentType: Schema.Literals(['Other', 'Salary']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('Salary')),
        ),
        batchBooking: Schema.Literals(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('BtchBookgExclude')),
        ),
        requestedExecutionDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdUndoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdWagesheetsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollrunId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        action: Schema.Literals(['confirm', 'cancel']).annotate({
          description: 'The action to perform on the payroll tax return',
          readOnly: false,
        }),
        id: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
        ).annotate({
          description: 'The unique identifier of an object (GUID/UUID)',
          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
      }),
    ),
  ),
})

export const patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ messageReference: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        action: Schema.Literals(['confirm', 'cancel']).annotate({
          description: 'The action to perform on the payroll tax return',
          readOnly: false,
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceSendresponsemessagebymessagereferenceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ messageReference: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        responseMessageFile: Schema.optionalKey(
          Schema.String.annotate({
            description: 'base64 encoded xml file of the response message',
            jsonSchemaExamples: [
              'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
            ],
            readOnly: false,
          }),
        ),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrolltaxreturnId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrolltaxreturnId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealPaymentStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrolltaxreturnId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdMessageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrolltaxreturnId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdOverviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrolltaxreturnId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdSendresponsemessageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrolltaxreturnId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        responseMessageFile: Schema.optionalKey(
          Schema.String.annotate({
            description: 'base64 encoded xml file of the response message',
            jsonSchemaExamples: [
              'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
            ],
            readOnly: false,
          }),
        ),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ upaPensionDeclarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ upaPensionDeclarationId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.Literals(['confirm', 'cancel']).annotate({
            description: 'The action to perform on the upa pensiondeclaration',
            readOnly: false,
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['id'].every((key) => key in input))),
    ),
  })

export const getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdMessageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ upaPensionDeclarationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulatedbasicjournalresultsreportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportType: Schema.Literals(['nonAggregated', 'aggregatedPerGeneralLedgerAccount']),
        groupingType: Schema.Literals([
          'perPeriod',
          'perDistributionUnit',
          'perPeriodPerDistributionUnit',
        ]),
        startPeriod: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        endPeriod: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulationsandbalancesreportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportType: Schema.Literals([
          'baseForCalculationBalancesAtStartOfYear',
          'leaveBalancesAtStartOfYear',
          'leaveAccrualWithinYear',
        ]),
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        includeEmploymentsThatEndedBeforeStartOfTheYear: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualpayrolltaxreturnreportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualwagesheetreportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportYear: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        startPeriod: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
        endPeriod: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAttachmentsofearningsreportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAuditTrailPayrollPeriodDataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        startDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2020-08-01'],
        }),
        endDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2020-08-31'],
        }),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAvailablepayrollcomponentsetsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdDeviatingpremiumswabHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdEmploymentPayrollDataAuditTrailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        startDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2020-08-01'],
        }),
        endDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2020-08-31'],
        }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodDataAuditTrailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        startDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2020-08-01'],
        }),
        endDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2020-08-31'],
        }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodsPayrollPeriodIdPayrollperioddataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollAdministrationId: Schema.String.check(Schema.isUUID()),
        payrollPeriodId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        payslipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        payrollComponentSet: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        payrollComponentCategory: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolladministrationsettingsreportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        reportYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollcomponentsYearYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollAdministrationId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsCompareHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollPeriodId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsInitialiseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsMinimizedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsPayrollPeriodIdPayrollresultsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollAdministrationId: Schema.String.check(Schema.isUUID()),
        payrollPeriodId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollComponents: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
            ),
          ).annotate({ jsonSchemaExamples: ['70,151,12'] }),
        ),
        payrollComponentSet: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollprocessoverviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollPeriodIdStart: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        payrollPeriodIdEnd: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsPeriodIdInitiationvaluesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String, periodId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollrunId: Schema.String.check(Schema.isUUID()),
        payrollPeriodId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsPayrolltaxreturnIdSepafileHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollAdministrationId: Schema.String.check(Schema.isUUID()),
        payrolltaxreturnId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        requestedExecutionDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPeriodreadyforpayrollHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ payrollAdministrationId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsYearHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        payrollAdministrationId: Schema.String.check(Schema.isUUID()),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2018] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        includeEmployeeSelfService: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersUsersDownloadrequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersUsersDownloadrequestsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersUsersDownloadrequestsDownloadRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ downloadRequestId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersUsersDownloadrequestsDownloadRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ downloadRequestId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersUsersDownloadrequestsDownloadRequestIdFileHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ downloadRequestId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const getProvidersEmployersUsersEmployerUserIdConfiguredexternaltenantHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerUserId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const patchProvidersEmployersUsersEmployerUserIdConfiguredexternaltenantHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerUserId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const deleteProvidersEmployersUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const patchProvidersEmployersUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersUsersUserIdEmployersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersUsersUserIdIntegrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersUsersUserIdIntegrationsApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isUUID()),
      applicationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersUsersUserIdIntegrationsApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isUUID()),
      applicationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersUsersUserIdIntegrationsApplicationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()), userId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersUsersUserIdNotificationsettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersUsersUserIdNotificationsettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workflowId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workflowId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersWorkflowsWorkflowIdTransitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workflowId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workflowTriggerMappingId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workflowTriggerMappingId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const deleteProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workflowTriggerMappingId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  })

export const getProvidersEmployersEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployerIdActualorganizationalentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdActualwagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdActualworkinghoursHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdAdministrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdAnnouncementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdApplicationsApplicationIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      applicationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdAssessmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdAssignedworkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdAuditTrailEmployeeDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
        jsonSchemaExamples: ['2020-08-01'],
      }),
      endDate: Schema.String.check(Schema.isPattern(/date/)).annotate({
        jsonSchemaExamples: ['2020-08-31'],
      }),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdBenefitinkindtypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdBenefitinkindtypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdBillableitemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdConceptemployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdConceptemployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdConceptemployeesSelfserviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdContractcodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdContractcodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdCustomfieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdCustomfieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdCustomholidaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdCustomholidaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDashboardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDashboardLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdDashboardLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDatanewbusinesstokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdDepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDocumentsAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdDocumentsAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        canWrite: Schema.optionalKey(
          Schema.Struct({
            departmentManager: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: false }),
            ),
            employee: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: false }),
            ),
            employer: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: false }),
            ),
            provider: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true], readOnly: false }),
            ),
          }).annotate({
            description: 'This object describes the authorization per category for each role.\n',
          }),
        ),
        category: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The category\n',
            jsonSchemaExamples: ['Arbeidsovereenkomst'],
            readOnly: false,
          }),
        ),
        isAuthorizaionEditRestricted: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the authorizations of the category can be edited or not.\n',
            readOnly: true,
          }),
        ),
        isTemplate: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates whether the category is a template.\n',
            readOnly: true,
          }),
        ),
      }),
    ),
  ),
})

export const deleteProvidersEmployersEmployerIdDocumentsCompletedossierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const postProvidersEmployersEmployerIdDocumentsCompletedossierInitiateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()), documentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()), documentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()), documentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployerIdDocumentsDocumentIdAudittrailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ documentId: Schema.String, employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDocumenttemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdDocumenttemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()), documentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()), documentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()), documentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const postProvidersEmployersEmployerIdDocumenttemplatesDocumentIdGeneratedocumentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        employerId: Schema.String.check(Schema.isUUID()),
        documentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEducationfurtherindicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdEducationfurtherindicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEducationtypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdEducationtypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmailidentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdEmailidentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdEmailidentitiesVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmailtemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      emailTemplateId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailtemplateId: Schema.String.check(Schema.isUUID()),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String, emailTemplateId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ emailtemplateId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String, emailTemplateId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ emailtemplateId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }).fields,
        ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
      }),
    ),
  },
)

export const getProvidersEmployersEmployerIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'x-reportinput': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmployeesActualpartnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmployeesChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmployeesContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmployeesEmploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmployeesEmploymentsWageProposalsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsActualbenefitsanddeductionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        referenceDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
        ),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const postProvidersEmployersEmployerIdEmployeesEmploymentsBenefitsanddeductionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAbsencesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
        startDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAvailablehoursHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
        startDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
        startDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaverequestsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
        startDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsComprehensiveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        referenceDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
        ),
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  },
)

export const getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsWithattachmentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsLastmodifiedversionnumbersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsLeaverequestsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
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
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsMinimizedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdEmployeesEmploymentsWagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmployeesSelfserviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployerIdEmployeesSelfserviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ employerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdEmploymenttemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdExternaltenantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLeaveProposedleavehoursHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2022-08-01'],
        }),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/date/)).annotate({
          jsonSchemaExamples: ['2022-08-07'],
        }),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLeavebalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2020-12-31'] }),
      ),
      leaveType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({ jsonSchemaExamples: [[1, 15, 99]] }),
            ),
          ),
        ),
      ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLeavebalancesGroupedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referenceDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2020-12-31'] }),
      ),
      leaveType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({ jsonSchemaExamples: [[1, 15, 99]] }),
            ),
          ),
        ),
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
      groupBy: Schema.Literals(['Department', 'Function']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLeavetypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLeavetypesLeaveTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leaveTypeId: Schema.String.check(Schema.isUUID()), employerId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putProvidersEmployersEmployerIdLeavetypesLeaveTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leaveTypeId: Schema.String.check(Schema.isUUID()), employerId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getProvidersEmployersEmployerIdLogoVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      version: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdModulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdNationalholidaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdNationalholidaysNationalHolidayIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        nationalHolidayId: Schema.String.check(Schema.isUUID()),
        employerId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  })

export const putProvidersEmployersEmployerIdNationalholidaysNationalHolidayIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        nationalHolidayId: Schema.String.check(Schema.isUUID()),
        employerId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getProvidersEmployersEmployerIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdPayrolladministrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdProformaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdProformaInitializeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdProviderlogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdProviderlogoVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      version: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdUseraccessibledepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdUsersDepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdUsersInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdUsersLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdUsersUserIdAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployerIdUsersUserIdAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersEmployersEmployerIdUsersUserIdDepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employerId: Schema.String.check(Schema.isUUID()),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['link', 'unlink']).annotate({
            description: 'The action to perform.',
            readOnly: false,
          }),
        ),
        departmentId: Schema.optionalKey(
          Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
          ).annotate({
            description: 'The unique identifier (GUID/UUID) of the department',
            jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
            readOnly: false,
          }),
        ),
        hasAccessToSubDepartments: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the user will have access to departments that are configured as sub-departments of the selected department.',
            jsonSchemaExamples: [false],
            readOnly: false,
          }),
        ),
      }),
    ),
  ),
})

export const getProvidersEmployersEmployerIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersEmployersEmployerIdWorkflowtriggermappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersEmployersEmployerIdWorkflowtriggermappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ employerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ leavePolicyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersNotificationsetsNotificationSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ notificationSetId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersUsersProviderUserIdConfiguredexternaltenantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerUserId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['cancellationPeriodTimeUnit.key eq 4'] }),
      ),
      orderBy: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?\w+(,-?\w+)*$/)).annotate({
          jsonSchemaExamples: ['-companyName,address.houseNumber'],
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const patchProvidersUsersProviderUserIdConfiguredexternaltenantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerUserId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdApplicationsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersProviderIdApplicationsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdAuthorizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdAuthorizationsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdBillableitemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdEmailidentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersProviderIdEmailidentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersProviderIdEmailidentitiesVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdEmailtemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.check(Schema.isUUID()),
      emailTemplateId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailtemplateId: Schema.String.check(Schema.isUUID()),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postProvidersProviderIdEmployersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdExternaltenantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdLeavePoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdLogoVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.check(Schema.isUUID()),
      version: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdNotificationsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getProvidersProviderIdPayrollprocessstatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payrollPeriodId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getQwoaterEmployersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getRdwservicesAdditionaltaxliabilityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ licensePlateNumber: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getUserFiltersettingsEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ employerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const putUserFiltersettingsEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ employerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getUserPhotoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postUserPhotoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const deleteUserPhotoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const putUsersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationSetId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteUsersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationSetId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        description: 'a broken business rule indacateds that the given payload is not valide',
      }).fields,
      ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
    }),
  ),
})

export const getUsersInitiatedworkflowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getUsersIntegrationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getUsersUserIdApplicationsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const postUsersUserIdApplicationsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getUsersUserIdYourcampusurlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getWageprojectionCladataCollectiveLaborAgreementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectiveLaborAgreementId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})

export const getWageprojectionCollectivelaboragreementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
        jsonSchemaExamples: ['Bearer <TOKEN>'],
      }),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json;version=2018-01-01'],
      }),
    }),
  ),
})
